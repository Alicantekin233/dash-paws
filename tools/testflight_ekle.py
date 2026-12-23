"""Hesap sahibini iç test grubuna ekler (TestFlight). E-posta kayda yazılmaz."""
import os, sys, time
import jwt, requests
def istek(m, yol, tamam=(), **k):
    n = int(time.time())
    t = jwt.encode({'iss': os.environ['ISSUER'], 'iat': n, 'exp': n + 900, 'aud': 'appstoreconnect-v1'}, os.environ['P8'], algorithm='ES256', headers={'kid': os.environ['KEY_ID']})
    r = requests.request(m, 'https://api.appstoreconnect.apple.com/v1/' + yol, headers={'Authorization': 'Bearer ' + t}, timeout=60, **k)
    if r.status_code in tamam: print('zaten var', r.status_code); return None
    if not r.ok: sys.exit(f"{m} {yol.split('?')[0]}: {r.status_code} " + str([(e.get('code'), e.get('title')) for e in r.json().get('errors', [])]))
    return r.json() if r.content else {}
app = istek('GET', 'apps', params={'filter[bundleId]': 'io.github.alicantekin233.' + sys.argv[1]})['data'][0]['id']
for _ in range(40):
    b = istek('GET', 'builds', params={'filter[app]': app, 'sort': '-uploadedDate', 'limit': 3})['data']
    if b and b[0]['attributes']['processingState'] != 'PROCESSING': break
    time.sleep(15)
for x in b: print('sürüm', x['attributes']['version'], x['attributes']['processingState'], 'şifreleme:', x['attributes']['usesNonExemptEncryption'])
g = next((x for x in istek('GET', f'apps/{app}/betaGroups')['data'] if x['attributes']['isInternalGroup']), None)
if not g:
    g = istek('POST', 'betaGroups', json={'data': {'type': 'betaGroups', 'attributes': {'name': 'Ekip', 'isInternalGroup': True, 'hasAccessToAllBuilds': True}, 'relationships': {'app': {'data': {'type': 'apps', 'id': app}}}}})['data']; print('grup açıldı')
u = next(x for x in istek('GET', 'users')['data'] if 'ACCOUNT_HOLDER' in x['attributes']['roles'])['attributes']
istek('POST', 'betaTesters', tamam=(409,), json={'data': {'type': 'betaTesters', 'attributes': {'email': u['username'], 'firstName': u['firstName'], 'lastName': u['lastName']}, 'relationships': {'betaGroups': {'data': [{'type': 'betaGroups', 'id': g['id']}]}}}})
for x in istek('GET', f"betaGroups/{g['id']}/betaTesters")['data']: print('test kullanıcısı:', x['attributes'].get('state'), x['attributes'].get('inviteType'))
d = istek('GET', f"builds/{b[0]['id']}/buildBetaDetail")['data']['attributes']; print(d)
