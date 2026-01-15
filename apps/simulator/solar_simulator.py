import requests, random, time

API_URL = "http://localhost:5000/api/data"

while True:
    payload = {
        "plant_id": 1,
        "power_kw": round(random.uniform(50, 200), 2),
        "voltage": round(random.uniform(300, 400), 1),
        "current": round(random.uniform(5, 15), 2),
        "temp_c": round(random.uniform(25, 45), 1),
        "irradiance_wm2": round(random.uniform(600, 1000), 1)
    }

    try:
        r = requests.post(API_URL, json=payload)
        print(f"Sent: {payload} | Status: {r.status_code}")
    except Exception as e:
        print("Error sending data:", e)
    time.sleep(10)
