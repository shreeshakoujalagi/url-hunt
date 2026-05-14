import urllib.parse
import re
import math
from collections import Counter

def calculate_entropy(text):
    if not text:
        return 0
    entropy = 0
    for x in set(text):
        p_x = float(text.count(x)) / len(text)
        entropy += - p_x * math.log(p_x, 2)
    return entropy

def extract_features(url):
    features = {}
    
    # 1. URL Length
    features['url_length'] = len(url)
    
    # 2. Number of dots
    features['num_dots'] = url.count('.')
    
    # 3. HTTPS presence
    features['https'] = 1 if url.startswith('https://') else 0
    
    # 4. IP address usage
    parsed_url = urllib.parse.urlparse(url)
    domain = parsed_url.netloc
    
    # Simple IP regex
    ip_pattern = re.compile(
        r'(([01]?\d\d?|2[0-4]\d|25[0-5])\.){3}([01]?\d\d?|2[0-4]\d|25[0-5])'
    )
    features['is_ip'] = 1 if ip_pattern.search(domain) else 0
    
    # 5. Number of special characters
    special_chars = ['@', '?', '-', '=', '_', '~', '%', '+', '&', '*']
    features['special_chars'] = sum(url.count(c) for c in special_chars)
    
    # 6. Number of hyphens
    features['num_hyphens'] = url.count('-')
    
    # 7. Suspicious keywords
    suspicious_keywords = ['login', 'verify', 'update', 'secure', 'account', 'banking', 'paypal', 'admin', 'free']
    features['suspicious_keywords'] = sum(1 for kw in suspicious_keywords if kw in url.lower())
    
    # 8. Number of subdomains
    if domain:
        parts = domain.split('.')
        # A rough estimate: if not an IP and more than 2 parts, count parts - 2 as subdomains (assuming .com, .co.uk etc are 1 or 2 parts)
        # For simplicity, just count total parts - 2
        features['num_subdomains'] = max(0, len(parts) - 2)
    else:
        features['num_subdomains'] = 0
        
    # 9. Entropy score
    features['entropy'] = calculate_entropy(url)
    
    return features

# For DataFrame creation
def extract_features_df(urls):
    import pandas as pd
    return pd.DataFrame([extract_features(url) for url in urls])
