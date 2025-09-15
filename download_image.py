import requests

url = "https://www.gannett-cdn.com/presto/2021/04/16/USAT/9b3522d3-a342-4217-b956-9a33827d0a2f-GGC_Cat_and_Kitten_Care_web.jpg?width=150&height=150"
response = requests.get(url)

with open("src/assets/kitten.jpg", "wb") as f:
    f.write(response.content)
