import sys, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
import os
D=os.environ.get("KOKORO_DIR", "./models/")
k=Kokoro(D+"kokoro-v1.0.onnx",D+"voices-v1.0.bin")
voice=sys.argv[1]; speed=float(sys.argv[2]); out=sys.argv[3]
lines={
 "s1":"CR renewal coming up? Employee visas to process? Who's handling your PRO work and government paperwork?",
 "s2":"CR and trade license renewals, computer cards, Q I Dees, labour approvals... There's a lot to keep track of.",
 "s3":"Meem Business Services helps your company with documents, government applications, and regular follow-ups.",
 "s4":"We've supported over five hundred businesses in Qatar across our corporate services.",
 "s5":"Need PRO support for your company? WhatsApp us today. Tell us what you need, and we'll guide you through the next steps.",
}
for key,t in lines.items():
    s,sr=k.create(t,voice=voice,speed=speed,lang="en-us")
    # trim silence
    idx=np.where(np.abs(s)>0.01)[0]; s=s[max(idx[0]-200,0):idx[-1]+2000]
    sf.write(f"{out}_{key}.wav",s,sr); print(key, round(len(s)/sr,2))
