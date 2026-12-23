"""Mağaza ekran görüntülerini App Store Connect taslağına yükler (GitHub Actions içinde çalışır)."""
import glob, hashlib, os, sys, time
import jwt, requests
APP = sys.argv[1]
API = 'https://api.appstoreconnect.apple.com/v1/'
def token():
    n = int(time.time())
    return jwt.encode({'iss': os.environ['ISSUER'], 'iat': n, 'exp': n + 900, 'aud': 'appstoreconnect-v1'},
                      os.environ['P8'], algorithm='ES256', headers={'kid': os.environ['KEY_ID']})
def istek(m, yol, **k):
    r = requests.request(m, yol if yol.startswith('http') else API + yol, headers={'Authorization': 'Bearer ' + token()}, timeout=60, **k)
    if not r.ok: sys.exit(f'{m} {yol}: {r.status_code} {r.text[:600]}')
    return r.json() if r.content else {}
app = istek('GET', 'apps', params={'filter[bundleId]': 'io.github.alicantekin233.' + APP})['data'][0]['id']
surum = istek('GET', f'apps/{app}/appStoreVersions', params={'filter[platform]': 'IOS'})['data']
surum = next(v for v in surum if v['attributes']['appStoreState'] in ('PREPARE_FOR_SUBMISSION', 'DEVELOPER_REJECTED', 'REJECTED', 'METADATA_REJECTED'))
dil = next(l for l in istek('GET', f"appStoreVersions/{surum['id']}/appStoreVersionLocalizations")['data'] if l['attributes']['locale'] == 'tr')
TIP = 'APP_IPHONE_67'
setler = istek('GET', f"appStoreVersionLocalizations/{dil['id']}/appScreenshotSets")['data']
s = next((x for x in setler if x['attributes']['screenshotDisplayType'] == TIP), None)
if not s:
    s = istek('POST', 'appScreenshotSets', json={'data': {'type': 'appScreenshotSets', 'attributes': {'screenshotDisplayType': TIP},
        'relationships': {'appStoreVersionLocalization': {'data': {'type': 'appStoreVersionLocalizations', 'id': dil['id']}}}}})['data']
for e in istek('GET', f"appScreenshotSets/{s['id']}/appScreenshots")['data']: istek('DELETE', 'appScreenshots/' + e['id'])
idler = []
for f in sorted(glob.glob(f'mobil/magaza/{APP}-[1-9]-*')):
    b = open(f, 'rb').read()
    g = istek('POST', 'appScreenshots', json={'data': {'type': 'appScreenshots', 'attributes': {'fileName': os.path.basename(f), 'fileSize': len(b)},
        'relationships': {'appScreenshotSet': {'data': {'type': 'appScreenshotSets', 'id': s['id']}}}}})['data']
    for o in g['attributes']['uploadOperations']:
        r = requests.request(o['method'], o['url'], headers={h['name']: h['value'] for h in o['requestHeaders']}, data=b[o['offset']:o['offset'] + o['length']], timeout=120)
        r.raise_for_status()
    istek('PATCH', 'appScreenshots/' + g['id'], json={'data': {'type': 'appScreenshots', 'id': g['id'], 'attributes': {'uploaded': True, 'sourceFileChecksum': hashlib.md5(b).hexdigest()}}})
    idler.append(g['id']); print('yüklendi', f)
if not idler: sys.exit('görsel bulunamadı')
for _ in range(30):
    d = [istek('GET', 'appScreenshots/' + i)['data']['attributes']['assetDeliveryState'] for i in idler]
    if any(x['state'] == 'FAILED' for x in d): sys.exit(str(d))
    if all(x['state'] == 'COMPLETE' for x in d): print('hepsi hazır'); break
    time.sleep(10)
else: sys.exit('işleme bitmedi')
