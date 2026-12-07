# ask-the-truck

## How it works
1. I type in a question on my page. It sends it to the proxy-key on Render (POST /chat).
2. proxy-key sends my question to my secret key and that asks Gemini.
3. Gemini responds to proxy-key and sends back the answer to be displayed on my page.

## Where the key is
The key is in Render (GEMINI_API_KEY).
It is not shown anywhere else.
I searched this repo and found nothing.

## Links
- Live site: https://zenspace-dev.github.io/ask-the-truck/
- proxy-key: https://proxy-key-abcd.onrender.com