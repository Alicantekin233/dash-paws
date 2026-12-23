"""İmzalı .ipa dosyasını App Store Connect'e yükler ve sonucu bekler (Build Upload API)."""
import hashlib, json, os, plistlib, sys, time, zipfile
import jwt, requests
IPA = sys.argv[1]
z = zipfile.ZipFile(IPA); info = plistlib.loads(z.read(next(n for n in z.namelist() if n.count('/') == 2 and n.endswith('.app/Info.plist'))))
def istek(m, yol, **k):
    n = int(time.time())
    t = jwt.encode({'iss': os.environ['ISSUER'], 'iat': n, 'exp': n + 900, 'aud': 'appstoreconnect-v1'}, os.environ['P8'], algorithm='ES256', headers={'kid': os.environ['KEY_ID']})
    r = requests.request(m, 'https://api.appstoreconnect.apple.com/v1/' + yol, headers={'Authorization': 'Bearer ' + t}, timeout=60, **k)
    if not r.ok: sys.exit(f'{m} {yol}: {r.status_code} {r.text[:1500]}')
    return r.json() if r.content else {}
app = istek('GET', 'apps', params={'filter[bundleId]': info['CFBundleIdentifier']})['data'][0]['id']
for u in istek('GET', f'apps/{app}/buildUploads')['data']:  # yarım kalan eski denemeler
    d = (u['attributes'].get('state') or {}).get('state'); print('önceki yükleme', u['attributes'].get('cfBundleVersion'), d)
    if d == 'AWAITING_UPLOAD': istek('DELETE', 'buildUploads/' + u['id'])
up = istek('POST', 'buildUploads', json={'data': {'type': 'buildUploads', 'attributes': {'cfBundleShortVersionString': info['CFBundleShortVersionString'], 'cfBundleVersion': info['CFBundleVersion'], 'platform': 'IOS'},
    'relationships': {'app': {'data': {'type': 'apps', 'id': app}}}}})['data']['id']
b = open(IPA, 'rb').read()
f = istek('POST', 'buildUploadFiles', json={'data': {'type': 'buildUploadFiles', 'attributes': {'fileName': os.path.basename(IPA), 'fileSize': len(b), 'uti': 'com.apple.ipa', 'assetType': 'ASSET'},
    'relationships': {'buildUpload': {'data': {'type': 'buildUploads', 'id': up}}}}})['data']
for o in f['attributes']['uploadOperations']:
    r = requests.request(o['method'], o['url'], headers={h['name']: h['value'] for h in o.get('requestHeaders') or []}, data=b[o['offset']:o['offset'] + o['length']], timeout=600); r.raise_for_status()
istek('PATCH', 'buildUploadFiles/' + f['id'], json={'data': {'type': 'buildUploadFiles', 'id': f['id'], 'attributes': {'uploaded': True, 'sourceFileChecksums': {'file': {'hash': hashlib.md5(b).hexdigest(), 'algorithm': 'MD5'}}}}})
print('dosya gönderildi, Apple kontrol ediyor')
for _ in range(80):
    a = istek('GET', 'buildUploads/' + up)['data']['attributes']; s = a.get('state') or {}; d = s.get('state') if isinstance(s, dict) else s
    print(d, flush=True)
    if d in ('COMPLETE', 'FAILED'): print(json.dumps(a, ensure_ascii=False, indent=1)); sys.exit(0 if d == 'COMPLETE' else 1)
    time.sleep(15)
sys.exit('Apple 20 dakikada bitirmedi, App Store Connect > TestFlight sayfasına bak')
