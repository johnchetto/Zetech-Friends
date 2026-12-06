def display_portfolio_stats():
    print("\n--- JOHN NDEGWA MACHARIA ---")
    print("Zetech University Journey · Class of 2026\n")
    
    skills = {
        "HTML": "Skeleton of the web (92%)",
        "CSS": "Bringing beauty to life (88%)",
        "JavaScript": "Making things move (82%)",
        "Python": "Solving real problems (80%)"
    }
    
    print("The Four Languages of My Journey:")
    for lang, desc in skills.items():
        print(f"  [{lang}] -> {desc}")
        
    print("\nStatus: GRADUATED ✅")
    print("Next Goal: Changing the world with code 🌍\n")

if __name__ == "__main__":
    display_portfolio_stats()