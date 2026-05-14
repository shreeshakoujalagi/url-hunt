import os
import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
import joblib
from feature_extractor import extract_features_df

def create_dummy_dataset():
    # Provide a list of safe and phishing URLs
    safe_urls = [
        "https://www.google.com",
        "https://www.github.com",
        "https://www.microsoft.com",
        "https://www.apple.com",
        "https://www.amazon.com",
        "https://www.netflix.com",
        "https://www.wikipedia.org",
        "https://www.linkedin.com",
        "https://www.twitter.com",
        "https://www.reddit.com"
    ]
    
    phishing_urls = [
        "http://192.168.1.100/login",
        "http://secure-update-account-paypal.com",
        "https://www.googIe.com-verify-account.net",
        "http://free-iphone-winner.com/claim?id=123",
        "http://10.0.0.5/admin-login.php",
        "http://apple-support-verify-id.com",
        "http://netflix-billing-update.info",
        "http://banking-secure-login-wellsfargo.com",
        "http://amazon-security-alert.net",
        "http://my-account-verify-info.com"
    ]
    
    urls = safe_urls + phishing_urls
    labels = [0] * len(safe_urls) + [1] * len(phishing_urls) # 0 for safe, 1 for phishing
    
    # Extract features
    df = extract_features_df(urls)
    df['label'] = labels
    
    return df

def train():
    print("Creating dataset and extracting features...")
    df = create_dummy_dataset()
    
    X = df.drop('label', axis=1)
    y = df['label']
    
    print("Training RandomForest model...")
    model = RandomForestClassifier(n_estimators=100, random_state=42)
    model.fit(X, y)
    
    # Save the model
    model_path = os.path.join(os.path.dirname(__file__), 'phishing_model.pkl')
    joblib.dump(model, model_path)
    print(f"Model saved to {model_path}")

if __name__ == "__main__":
    train()
