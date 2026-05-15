import json
import urllib.request
import urllib.error

url = 'http://127.0.0.1:8000/register'
data = json.dumps({'username': 'testuser2', 'password': 'Password123!'}).encode('utf-8')
req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})

try:
    with urllib.request.urlopen(req) as resp:
        print(resp.status)
        print(resp.read().decode())
except urllib.error.HTTPError as err:
    print('ERR', err.code)
    print(err.read().decode())
except Exception as err:
    print('EX', err)
