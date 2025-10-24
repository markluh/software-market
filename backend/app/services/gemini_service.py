import os
from typing import Optional


# We provide a thin wrapper around Google's Gen AI SDK. There are a couple
# of client libraries/versions in the wild. This wrapper tries to support
# the common patterns. Make sure to `pip install google-genai` (or the
# appropriate package) and set GEMINI_API_KEY in your environment.


GEMINI_MODEL = 'gemini-2.5-flash'




def generate_description(software_name: str, keywords: Optional[str] = None) -> str:
    prompt = f"Write a concise, marketing-style product description for a software product named '{software_name}'."
    if keywords:
        prompt += f" Include these keywords naturally: {keywords}."


    # The exact client API can vary between google-genai / google-generativeai packages.
    # The recommended approach: use the Google Gen AI SDK. Example shown below.


    try:
        # Preferred modern SDK (google.genai)
        from google import genai
        client = genai.Client()
        resp = client.models.generate_content(model=GEMINI_MODEL, contents=prompt)
        # Response object differs by client; common attribute is text or content
        if hasattr(resp, 'text'):
            return resp.text
        elif isinstance(resp, dict) and 'candidates' in resp:
            return resp['candidates'][0].get('content', '')
        else:
            return str(resp)
    except Exception:
        # Fallback to older package name
        try:
            import google.generativeai as genai
            genai.configure(api_key=os.environ.get('GEMINI_API_KEY'))
            model = genai.GenerativeModel(GEMINI_MODEL)
            response = model.generate_content(prompt)
            # This also depends on library version
            return getattr(response, 'text', str(response))
        except Exception as exc:
            # Bubble up a helpful error
            raise RuntimeError('Gemini client error: ' + str(exc))
