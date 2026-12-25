"""Dağıtım sertifikası ve App Store imza profilini hazırlar (GitHub Actions, macOS).
Apple'ın bulut imzası addaki Türkçe harfi bozduğu için (ITMS-90035) kendi sertifikamızı kullanırız.
Özel anahtar, .p8 metninden türetilen anahtarla şifrelenip önbellekte saklanır."""
import base64, hashlib, json, os, sys, time
import jwt, requests
from cryptography import x509
from cryptography.fernet import Fernet
from cryptography.hazmat.primitives import hashes, serialization as ser
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.hazmat.primitives.serialization import pkcs12
from cryptography.x509.oid import NameOID
APP, KASA, CIKTI = sys.argv[1:4]
BUNDLE = 'io.github.alicantekin233.' + APP
P8 = os.environ['P8'].strip() + '\n'
F = Fernet(base64.urlsafe_b64encode(hashlib.sha256(b'dash-paws-imza\n' + P8.encode()).digest()))
def istek(m, yol, tamam=(), **k):
    n = int(time.time())
    t = jwt.encode({'iss': os.environ['ISSUER'], 'iat': n, 'exp': n + 900, 'aud': 'appstoreconnect-v1'}, P8, algorithm='ES256', headers={'kid': os.environ['KEY_ID']})
    r = requests.request(m, 'https://api.appstoreconnect.apple.com/v1/' + yol, headers={'Authorization': 'Bearer ' + t}, timeout=60, **k)
    if r.status_code in tamam: return None
    if not r.ok: sys.exit(f'{m} {yol}: {r.status_code} {r.text[:600]}')
    return r.json() if r.content else {}
kasa = cert = None
if os.path.exists(KASA):
    kasa = json.loads(F.decrypt(open(KASA, 'rb').read()))
    cert = istek('GET', 'certificates/' + kasa['id'], tamam=(404,))
if cert:
    key = ser.load_pem_private_key(kasa['key'].encode(), None); cert = cert['data']; print('kayıtlı sertifika kullanılıyor')
else:
    key = rsa.generate_private_key(65537, 2048)
    csr = x509.CertificateSigningRequestBuilder().subject_name(x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, 'dash-paws-github')])).sign(key, hashes.SHA256())
    cert = istek('POST', 'certificates', json={'data': {'type': 'certificates', 'attributes': {'certificateType': 'DISTRIBUTION', 'csrContent': csr.public_bytes(ser.Encoding.PEM).decode()}}})['data']
    pem = key.private_bytes(ser.Encoding.PEM, ser.PrivateFormat.PKCS8, ser.NoEncryption()).decode()
    open(KASA, 'wb').write(F.encrypt(json.dumps({'key': pem, 'id': cert['id']}).encode())); print('yeni sertifika oluşturuldu')
c = x509.load_der_x509_certificate(base64.b64decode(cert['attributes']['certificateContent']))
enc = ser.PrivateFormat.PKCS12.encryption_builder().kdf_rounds(50000).key_cert_algorithm(pkcs12.PBES.PBESv1SHA1And3KeyTripleDESCBC).hmac_hash(hashes.SHA1()).build(os.environ['PAROLA'].encode())
open(CIKTI + '/imza.p12', 'wb').write(pkcs12.serialize_key_and_certificates(b'imza', key, c, None, enc))
BULUT = APP == 'dashpaws'  # iCloud anahtar-değer yedeği
bid = next(b for b in istek('GET', 'bundleIds', params={'filter[identifier]': BUNDLE})['data'] if b['attributes']['identifier'] == BUNDLE)
if BULUT:
    var = [y['attributes']['capabilityType'] for y in istek('GET', f"bundleIds/{bid['id']}/bundleIdCapabilities")['data']]
    if 'ICLOUD' not in var:
        istek('POST', 'bundleIdCapabilities', json={'data': {'type': 'bundleIdCapabilities', 'attributes': {'capabilityType': 'ICLOUD', 'settings': [{'key': 'ICLOUD_VERSION', 'options': [{'key': 'XCODE_6'}]}]},
            'relationships': {'bundleId': {'data': {'type': 'bundleIds', 'id': bid['id']}}}}})
        print('iCloud yeteneği eklendi')
ad = f"{APP}-github-{cert['id']}" + ('-icloud' if BULUT else '')
prof = next((p for p in istek('GET', 'profiles', params={'filter[name]': ad})['data'] if p['attributes']['profileState'] == 'ACTIVE'), None)
if not prof:
    prof = istek('POST', 'profiles', json={'data': {'type': 'profiles', 'attributes': {'name': ad, 'profileType': 'IOS_APP_STORE'},
        'relationships': {'bundleId': {'data': {'type': 'bundleIds', 'id': bid['id']}}, 'certificates': {'data': [{'type': 'certificates', 'id': cert['id']}]}}}})['data']
    print('imza profili oluşturuldu')
veri = base64.b64decode(prof['attributes']['profileContent'])
yer = os.path.expanduser('~/Library/Developer/Xcode/UserData/Provisioning Profiles'); os.makedirs(yer, exist_ok=True)
for y in (f"{yer}/{prof['attributes']['uuid']}.mobileprovision", CIKTI + '/imza.mobileprovision'): open(y, 'wb').write(veri)
open(os.environ['GITHUB_ENV'], 'a').write(f'PROFIL={ad}\nIMZA={c.fingerprint(hashes.SHA1()).hex().upper()}\n')
