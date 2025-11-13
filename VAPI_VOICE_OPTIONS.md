# Vapi Voice Options

## ElevenLabs Voices (Recommended)
- `rachel` - Natural female voice (currently using)
- `drew` - Natural male voice
- `clyde` - Deep male voice

## Play.ht Voices
- `jennifer` - Professional female voice

## Azure Voices
- `en-US-AriaNeural` - Microsoft Azure voice

## Deepgram Voices
- `aura-asteria-en` - Deepgram voice

To change voice, modify the voice object in VapiWidget.jsx:

```javascript
voice: {
  provider: "11labs",
  voiceId: "rachel"  // Change this to try different voices
}
```