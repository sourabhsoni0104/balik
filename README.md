# Balik

**Lost pets come home. Unclaimed rewards go to a rescue.**

[Open the live demo](https://sourabhsoni0104.github.io/balik/)

Balik is a lost-and-found board for pets in Malaysia. The name means "go home" in Malay. An owner posts a lost pet and can offer a reward. Anyone who finds an animal can check a photo of it against the open notices.

This is a demo. Payments are simulated and no money moves.

## How money reaches rescues

- **Finders** can keep the reward, or give half or all of it to a rescue.
- **Owners** can give some of a reward that wasn't needed, such as when the pet comes home alone.
- **Friends** can give RM5, RM10 or RM20 in the pet's name.

At launch, money would go straight to the rescue by DuitNow QR. Balik would never hold it.

## Try it

1. Open **I lost a pet** and post one or two photos of a cat or dog.
2. Open **I found a pet** and check a different photo of the same animal, taken on another day.
3. Press **Send a doctored copy** to see what happens when a scammer reuses the owner's photo.
4. Press **Bahasa Melayu** to switch language.

No pet nearby? Press **Add the sample pets** on the front page. It posts notices for Socks and Bo, and the **I found a pet** page then offers a different photo of each one to check.

The first check is slower because it downloads the photo models.

## How the photo check works

| Photo | Result |
|---|---|
| The owner's own photo, even cropped or mirrored | Blocked |
| The same animal in a new photo | The owner is told |
| Hard to tell | The finder picks from up to five close notices, then takes another photo |
| A different animal | No match |

It all runs in the browser:

1. YOLOS-tiny finds the cat or dog in the photo.
2. DINOv2-small turns the animal into numbers that describe how it looks.
3. A small layer we trained makes those numbers better at telling individual pets apart.
4. A separate check compares the pictures directly to catch copies.

## How it limits scams

- Notices say there is a reward, but not how much.
- Nobody pays until the owner confirms the pet is home.
- Finders who return several pets in a month are held for review.

## Results

These are the scores saved with the model in this repo (`m2612231716`), and the same ones the app shows under **How it works**. The pets came from rescuers the model never saw.

| Test | Score |
|---|---|
| Right pet in the closest five of 500, photos from different places | 81% |
| Right pet in the closest five of 500, backgrounds removed | 82% |
| Same pet: owner told straight away | 61% |
| Same pet: shown as a possible match | 39% |
| Lookalike (same species, breed and main colour): false alert | 1% |
| Doctored copies caught | 96% |
| Real photos blocked by mistake | 1% |

An earlier run compared our layer with simpler methods on 1,324 pets. Brackets show the 95% range.

| Method, earlier run | Photos from different places | Backgrounds removed |
|---|---|---|
| Colour and coat filter, if the finder enters exactly what the owner did | 55% (51% to 59%) | Not tested |
| DINOv2-small before training | 47% (44% to 50%) | 67% (64% to 70%) |
| **DINOv2-small with our layer** | **74% (71% to 77%)** | **81% (78% to 83%)** |

In that run, 54% of same-pet photos triggered an alert, 41% counted as possible matches and 5% were missed.

## Limits

- It was tested on adoption photos, not on real lost-pet cases.
- An AI-made picture of the right animal can pass the check.
- About 1 in 4 pets pasted onto a new background gets past the copy check.
- The detector sometimes finds no animal in a clear photo, most often with dark, curly-coated dogs. Another photo usually works.
- Pets with one plain colour cause more false alerts.
- Two photos taken seconds apart can look like a copy.

## Privacy

Photos stay on your device. If you share a notice, the link itself contains a small photo and the notice details, so anyone with the link can see them.

## Files

| File | What it is |
|---|---|
| `index.html` | The app |
| `malay.js` | The Malay text. To fix a translation, change only the Malay half of a line |
| `model.json` | Our trained layer, the alert settings and the test results |
| `samples.json`, `samples/` | Two sample pets, with a notice photo and a "found" photo of each |
| `tests/` | Checks on the translations, model file and samples. Run `node --test` |

## Run it on your computer

Run `python -m http.server 8000` in this folder, then open `http://localhost:8000`. If you open `index.html` directly, the browser can't load `model.json` and the app uses untested starter settings.

## Credits

- [YOLOS-tiny](https://huggingface.co/Xenova/yolos-tiny) and [DINOv2-small](https://huggingface.co/Xenova/dinov2-small), run with [Transformers.js](https://github.com/huggingface/transformers.js)
- Our layer was trained on a Kaggle dataset of pet adoption listings. No photos from it are in this repo.
- Sample photos of Socks and Bo are White House photographs in the public domain, from Wikimedia Commons: [Socks, notice](https://commons.wikimedia.org/wiki/File:Socks_the_Cat_Official_Portrait.jpg), [Socks, found](https://commons.wikimedia.org/wiki/File:Socks_the_Cat_Explores.jpg), [Bo, notice](https://commons.wikimedia.org/wiki/File:First_Dog_Bo_Obama.jpg), [Bo, found](https://commons.wikimedia.org/wiki/File:Bo_Obama_March_2010_(a).jpg).
