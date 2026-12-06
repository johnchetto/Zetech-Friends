import json
import time

def type_print(text, speed=0.02):
    for char in text:
        print(char, end='', flush=True)
        time.sleep(speed)
    print()

print("\n" + "="*50)
print("  ZETECH FRIENDS TRIBUTE · PYTHON GENERATOR")
print("="*50 + "\n")

try:
    with open('../data.json', 'r') as file:
        data = json.load(file)
        
    type_print(f"Loading memories from {data['university']}...\n")
    
    for friend in data['friends']:
        type_print(f"🤝 {friend['name']}")
        type_print(f"   Memory: {friend['memory']}\n", speed=0.01)
        
    type_print("To the Class of 2026: We made it! 🎓")
    
except FileNotFoundError:
    print("Error: data.json not found. Make sure it is in the main folder.")