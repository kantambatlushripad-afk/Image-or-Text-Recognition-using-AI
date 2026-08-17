import requests
import urllib.parse

svg = '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#FFFFFF"/><rect x="50" y="80" width="300" height="120" fill="#FF0000"/></svg>'
# Use percent-encoding for the SVG part to be safe
data_url = 'data:image/svg+xml;utf8,' + urllib.parse.quote(svg)
try:
    r = requests.post('http://127.0.0.1:5000/api/detect', json={'image': data_url, 'filename': 'test.svg'})
    print('STATUS', r.status_code)
    print(r.text)
except Exception as e:
    print('ERROR', e)
