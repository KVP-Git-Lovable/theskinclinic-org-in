/**
 * Longer, treatment-specific information for each service page: what happens, preparation, aftercare,
 * results, side effects and common questions.
 *
 * This is general patient education written in plain language. It is NOT medical advice and it does not
 * replace an examination. Every entry must be reviewed by the clinic's doctors before it is published,
 * and edited wherever the clinic's own protocol differs (for example timings, products and aftercare).
 * Session counts and downtime stay in services.ts so the two can never disagree.
 */
export interface ServiceDetail {
  /** Longer explanation, one paragraph each. */
  inDetail: string[];
  /** What happens at the visit, in order. */
  visit: string[];
  before: string[];
  after: string[];
  /** What results to expect, and when. */
  results: string;
  /** Things to tell the doctor first, because they may change the plan or rule the treatment out. */
  tellDoctor: string[];
  sideEffects: string[];
  /** When to call the clinic after treatment. */
  callUs: string;
  faqs: { q: string; a: string }[];
}

const SUN_2W = "Avoid strong sun, tanning and sunbeds on the area for about two weeks before your visit.";
const SUNSCREEN = "Use a broad-spectrum sunscreen every morning and reapply when you are outdoors.";

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "revlite-laser": {
    inDetail: [
      "Revlite is a Q-switched Nd:YAG laser. It sends out extremely short pulses of light that pigment (melanin) absorbs. The pulse shatters the pigment into tiny particles, which your body then clears away.",
      "For melasma and general tone, the laser is used at gentle settings over several sessions ('laser toning'). For stubborn spots, birthmarks or tattoos, stronger settings may be used. Your doctor chooses the settings after looking at your skin type and the kind of pigment you have.",
    ],
    visit: [
      "Your doctor examines your skin and decides whether laser is the right choice, or whether creams or peels should come first.",
      "Your skin is cleaned, and you are given protective eyewear.",
      "The laser is passed over the area. Most people describe it as a light snapping or warm, prickling feeling.",
      "A soothing product and sunscreen are applied, and you are told how to look after your skin.",
    ],
    before: [
      SUN_2W,
      "Come with clean skin, without make-up or heavy creams.",
      "Tell your doctor about any creams or tablets you use, especially retinoids, bleaching creams and steroid creams.",
    ],
    after: [
      "Mild redness or a feeling of warmth is common and usually settles within a few hours.",
      SUNSCREEN,
      "Do not scratch or pick at the skin. Use only the products your doctor has recommended.",
      "Keep your follow-up visits. Sun protection matters most in the weeks after treatment.",
    ],
    results: "Skin usually looks brighter and more even gradually over a course of sessions, rather than straight away. Melasma is a long-term condition and can return, particularly with sun or hormonal changes, so ongoing care and sun protection are usually needed.",
    tellDoctor: [
      "You are pregnant or breastfeeding",
      "You have had a recent tan or sunburn on the area",
      "You take medicines that make skin sensitive to light",
      "You have an active skin infection, or cold sores near the area",
      "You tend to get dark marks or thick scars after injuries",
    ],
    sideEffects: [
      "Redness or mild swelling for a few hours",
      "Temporary tenderness",
      "Darkening or lightening of the skin, which is uncommon and usually temporary",
      "Pigment returning in melasma",
    ],
    callUs: "blisters, increasing pain, signs of infection, or new dark or pale patches that are not settling.",
    faqs: [
      { q: "Does it hurt?", a: "Most people find it comfortable, like a rubber band snapping against the skin. If you are sensitive, tell your doctor and the settings or comfort measures can be adjusted." },
      { q: "Can it remove melasma for good?", a: "Laser can lighten melasma, but it is not a one-time cure. It often returns with sun exposure or hormonal changes, so maintenance care is part of the plan." },
      { q: "Can I go back to work the same day?", a: "Usually yes. Downtime is minimal, though the area may look slightly pink for a few hours." },
      { q: "Is it safe for Indian skin?", a: "Laser toning can be used on Indian skin when the settings are chosen carefully. That is why your doctor checks your skin type first, and may suggest a different option if laser is not right for you." },
    ],
  },

  "chemical-peels": {
    inDetail: [
      "A chemical peel applies a carefully chosen acid to the skin for a short, timed period. AHA peels (such as glycolic acid) smooth the surface, BHA peels (salicylic acid) work well inside oily, clogged pores, and TCA peels reach slightly deeper.",
      "The strength and type are matched to your concern, such as tanning, pigmentation, acne or texture, and to how sensitive your skin is. Peels are often done as a course, starting gently and building up.",
    ],
    visit: [
      "Your doctor checks your skin and your current products, and picks the peel for your concern.",
      "Your skin is cleaned and protected around the eyes, nose and lips.",
      "The peel is applied and left on for a set number of minutes. You may feel tingling or a warm, stinging feeling.",
      "The peel is then neutralised or washed off, and a calming product and sunscreen are applied.",
    ],
    before: [
      "Your doctor may ask you to pause retinoids, scrubs and other strong products for a few days before.",
      "Do not wax, thread or bleach the area for about a week beforehand.",
      SUN_2W,
    ],
    after: [
      "Your skin may feel tight and look pink, and mild flaking is common for a few days.",
      "Let flakes shed naturally. Do not pick or peel them off.",
      "Use a gentle cleanser and moisturiser, and avoid scrubs, retinoids and strong actives until your doctor says it is safe.",
      SUNSCREEN,
    ],
    results: "Many people notice smoother, brighter skin within a week or so, once the flaking has settled. Pigmentation, acne marks and texture improve steadily over a course of peels. Results fade without maintenance.",
    tellDoctor: [
      "You are pregnant or breastfeeding",
      "You take or recently took isotretinoin (a strong acne tablet)",
      "You get cold sores, as peels can trigger them",
      "Your skin is sunburnt, irritated or has open spots",
      "You have had a recent laser, waxing or similar treatment on the area",
    ],
    sideEffects: [
      "Stinging, redness and tightness",
      "Dryness and flaking for a few days",
      "Temporary darkening of the skin (more likely in deeper skin tones and with sun exposure)",
      "Rarely: prolonged redness, infection or scarring",
    ],
    callUs: "blisters, severe pain, pus, spreading redness, or marks that are getting darker.",
    faqs: [
      { q: "Will my face peel off in sheets?", a: "Not with light and medium-depth peels used in a clinic. You are more likely to see mild flaking for a few days. Your doctor will tell you what to expect for your peel." },
      { q: "How soon can I wear make-up?", a: "This depends on the peel. Your doctor will tell you, but it is often the next day for light peels." },
      { q: "Can I get a peel in summer or the monsoon?", a: "Yes, as long as you protect your skin from the sun. Your doctor will choose the peel for the season and your skin." },
      { q: "How many peels will I need?", a: "Often a course spread over several weeks. The number depends on your skin and your concern." },
    ],
  },

  "scar-treatment": {
    inDetail: [
      "Acne scars come in different types. Pitted scars (atrophic scars) are the most common, and each type responds best to a different approach. The scar plan at the clinic can combine fractional laser, microneedling and PRP.",
      "Fractional laser makes thousands of tiny, controlled columns of injury, and the skin heals by building new collagen. Microneedling does something similar with very fine needles. PRP (platelet-rich plasma, made from a small sample of your own blood) is used to support healing.",
    ],
    visit: [
      "Your doctor examines your scars, notes their type and depth, and plans which methods to use and in what order.",
      "Numbing cream is usually applied and left on for a while, so the treatment is comfortable.",
      "The laser, microneedling or PRP step is done as planned.",
      "A soothing product is applied. You are told how to care for your skin as it heals.",
    ],
    before: [
      SUN_2W,
      "Do not start new acne or exfoliating products without asking your doctor.",
      "Tell the clinic if you have an active acne flare or a cold sore, as the session may need to be moved.",
    ],
    after: [
      "Redness, a feeling of tightness and mild swelling are common for a day or two. After microneedling or fractional laser, the skin can look like a mild sunburn.",
      "Keep your skin clean and moisturised, using only what your doctor advised.",
      "Do not pick at scabs or flakes.",
      SUNSCREEN,
    ],
    results: "Scars improve slowly, as new collagen forms over weeks to months. Most people see change after a few sessions, with continued improvement for some months after. Scars improve, but they rarely disappear completely.",
    tellDoctor: [
      "You are pregnant or breastfeeding",
      "You take or recently took isotretinoin (a strong acne tablet)",
      "You have active acne, cold sores or any skin infection",
      "You tend to form raised, thick scars (keloids)",
      "You take blood thinners or have a bleeding or clotting problem",
    ],
    sideEffects: [
      "Redness, swelling and a feeling like sunburn for a few days",
      "Small scabs or pinpoint bleeding after microneedling",
      "Dark patches after treatment (more likely in deeper skin tones, and with sun exposure)",
      "Rarely: infection or worse scarring",
    ],
    callUs: "increasing pain, pus, fever, blisters, or marks that are getting darker.",
    faqs: [
      { q: "How much can my scars improve?", a: "It depends on the type, depth and age of the scars. Your doctor will give you a realistic idea after examining them. Improvement is common, but complete removal is not." },
      { q: "Is it painful?", a: "Numbing cream is used, so most people feel pressure or a prickling feeling. Your doctor can adjust the plan if you find it uncomfortable." },
      { q: "How long before I can go out?", a: "Redness usually settles in a few days. Downtime depends on the method used and your doctor will explain this for your plan." },
      { q: "Can it be done on body scars?", a: "Some body scars can be treated. They often heal more slowly than facial scars, so your doctor will assess them first." },
    ],
  },

  "pore-refining": {
    inDetail: [
      "Pore size is mostly inherited, but pores look larger when skin is oily, when dead skin builds up, or when the skin around them loses firmness. This treatment tackles these causes with a plan matched to your skin.",
      "Depending on what your doctor finds, the plan may include peels to clear pores, lasers or microneedling to stimulate collagen, and radiofrequency to tighten the skin around the pores.",
    ],
    visit: [
      "Your doctor looks at your skin type, oil levels, any acne and how the pores look up close.",
      "A plan is set out. This may combine different treatments across your sessions.",
      "Your skin is cleaned, and numbing cream is used if the method needs it.",
      "The treatment is done, then a soothing product and sunscreen are applied.",
    ],
    before: [
      SUN_2W,
      "Pause scrubs, retinoids and strong exfoliating products if your doctor asks you to.",
      "Come with clean skin, without make-up.",
    ],
    after: [
      "Pink skin and mild tightness are common, and usually settle in a day or two.",
      "Use a gentle cleanser and moisturiser. Avoid scrubs until your doctor says you can restart.",
      SUNSCREEN,
    ],
    results: "Pores will look smaller and skin smoother and firmer, gradually over a course. Pores cannot be closed completely, and results are kept up with a good routine.",
    tellDoctor: [
      "You are pregnant or breastfeeding",
      "You take or recently took isotretinoin (a strong acne tablet)",
      "You have active acne, cold sores or any skin infection",
      "You have a pacemaker or other implanted device (for radiofrequency)",
    ],
    sideEffects: [
      "Redness and mild swelling for a day or so",
      "Dryness or flaking after peels",
      "Temporary darkening of the skin, especially if the sun is not avoided",
    ],
    callUs: "blisters, severe pain, pus, or marks that are getting darker.",
    faqs: [
      { q: "Can pores be made to disappear?", a: "No. Treatment can make them look smaller and the skin smoother, but pores are a natural part of skin." },
      { q: "Is it suitable for oily skin?", a: "Yes. Oily, acne-prone skin is one of the most common reasons for this treatment." },
      { q: "How many sessions do I need?", a: "Typically a course, as listed above. Your doctor will adjust this after seeing how your skin responds." },
    ],
  },

  hydrafacial: {
    inDetail: [
      "HydraFacial is a facial done with a handheld device that works in steps: it cleanses, gently exfoliates, loosens and extracts debris from pores, and then infuses serums into the skin using a gentle vacuum-like suction.",
      "Because the serums and the level of treatment can be chosen for your skin, it can be used for dull, dehydrated or congested skin. It is gentle enough to repeat regularly and has no recovery period.",
    ],
    visit: [
      "Your skin is checked and cleansed.",
      "Dead skin is gently exfoliated, and a mild peel solution may be used.",
      "The device extracts impurities from the pores.",
      "Hydrating and nourishing serums are infused, and sunscreen is applied.",
    ],
    before: [
      "Come with clean skin. You do not need any special preparation.",
      "Avoid scrubs, waxing or strong exfoliating products for a few days before.",
      "Tell the clinic if you have a sunburn or an active skin flare-up.",
    ],
    after: [
      "You can go back to your day straight away, and make-up is usually fine if you wish.",
      "Avoid scrubs and strong active products for a day or two.",
      SUNSCREEN,
    ],
    results: "Skin looks fresher and more hydrated straight away. The glow lasts for days to a couple of weeks, which is why many people book regular sessions, or one a few days before an event.",
    tellDoctor: [
      "Your skin is sunburnt, or has open sores or a flare-up of eczema, rosacea or acne",
      "You are pregnant (some serums are avoided)",
      "You take or recently took isotretinoin (a strong acne tablet)",
      "You are allergic to any skincare ingredient",
    ],
    sideEffects: [
      "Mild, temporary pinkness",
      "A feeling of tightness or light sensitivity for a few hours",
      "Rarely: irritation or a breakout",
    ],
    callUs: "your skin stays red or irritated for more than a day or two, or you develop a rash.",
    faqs: [
      { q: "Does it hurt?", a: "No. Most people find it relaxing, with a mild suction feeling." },
      { q: "How often can I have it?", a: "Many people have it every few weeks. Your doctor can suggest what suits your skin." },
      { q: "Will it clear acne?", a: "It helps clear clogged pores and can support an acne routine, but active or severe acne needs medical treatment as well." },
      { q: "Can I have it before an event?", a: "Yes. It is popular a few days before an event, since there is no downtime." },
    ],
  },

  "ipl-photofacial": {
    inDetail: [
      "IPL (intense pulsed light), also called a photofacial, uses broad-spectrum light rather than a single-wavelength laser. The pigment in sun spots and the blood in tiny surface vessels absorb the light, which breaks them down so the body can clear them.",
      "It works well on sun damage, freckles and visible redness. It is not suitable for every skin tone, because it is attracted to pigment, so the settings and device need to be matched to your skin. Your doctor will check this first, and may suggest a different option.",
    ],
    visit: [
      "Your doctor checks your skin type, tan and concerns, and may test a small area.",
      "Your skin is cleaned, a cooling gel is applied, and you are given protective eyewear.",
      "Pulses of light are passed over the area. You may feel a quick, warm snap.",
      "A soothing product and sunscreen are applied.",
    ],
    before: [
      "Avoid strong sun, tanning and sunbeds for at least two to four weeks. Tanned skin raises the risk of side effects.",
      "Do not use self-tanning products on the area.",
      "Tell your doctor about any tablets or creams that make skin sensitive to light.",
    ],
    after: [
      "The skin may look pink for a few hours, and dark spots may look darker for a week or two before they flake away. Do not pick them.",
      "Avoid heat, saunas and harsh products for a day or two.",
      SUNSCREEN,
    ],
    results: "After a course of sessions, skin tone looks more even, with fewer spots and less redness. Sun exposure will bring new damage, so sun protection keeps results.",
    tellDoctor: [
      "You are pregnant",
      "You have a recent tan or sunburn",
      "You take medicines that make skin sensitive to light, such as some antibiotics or isotretinoin",
      "You have had skin cancer or have a mole you are unsure about on the area",
      "You have a darker skin tone, or a tendency to get dark marks after injuries",
    ],
    sideEffects: [
      "Redness and mild swelling for a few hours",
      "Darkened spots that flake off over 1–2 weeks",
      "Rarely: blisters, or darkening or lightening of the skin",
    ],
    callUs: "blisters, increasing pain, or patches that are getting darker or paler.",
    faqs: [
      { q: "Is IPL the same as laser?", a: "No. IPL uses a broad band of light, while a laser uses a single wavelength. Your doctor will explain which suits your concern and skin." },
      { q: "Is IPL suitable for Indian skin?", a: "It can be used in some cases but needs careful assessment, because deeper skin tones are more likely to have side effects. Your doctor will tell you whether IPL, or another option, is better for you." },
      { q: "Can IPL treat melasma?", a: "Generally not. IPL can worsen melasma in some people, so it is usually not the first choice. Your doctor will advise." },
    ],
  },

  "lip-toning": {
    inDetail: [
      "Lips can look dark because of natural pigment, smoking, sun, product use or past irritation. There are two routes. Lip toning uses a laser to gradually lighten the pigment. Lip Perk is a treatment that exfoliates and deeply hydrates the lips, so they look softer and fuller.",
      "Your doctor will help you pick one or combine them, based on the cause of the darkness and the condition of your lips.",
    ],
    visit: [
      "Your doctor examines your lips and asks about habits, products and any cold sores.",
      "Your lips are cleaned, and numbing cream may be applied if needed.",
      "Laser toning or Lip Perk is carried out as planned.",
      "A lip balm with sun protection is applied.",
    ],
    before: [
      "Remove all lipstick and lip products.",
      "Tell the clinic if you have a cold sore or a tingling that warns of one.",
      SUN_2W,
    ],
    after: [
      "Lips may feel dry, tight or slightly swollen for a day or two.",
      "Use the lip balm your doctor recommends, and drink plenty of water.",
      "Avoid lipstick and strong or spicy products until your doctor says it is fine.",
      "Do not pick at any flaking skin.",
    ],
    results: "Lip tone lightens gradually over a course of laser toning, and lips look softer after Lip Perk. Results last better if you protect your lips from the sun, avoid smoking and keep them moisturised.",
    tellDoctor: [
      "You get cold sores",
      "You are pregnant or breastfeeding",
      "You have lip fillers, or recent dental or lip procedures",
      "Your lips are cracked, infected or sunburnt",
    ],
    sideEffects: [
      "Dryness, tightness and mild swelling for a day or two",
      "Temporary darkening, before the lips lighten",
      "A cold sore breakout, if you are prone to them",
    ],
    callUs: "blisters, a cold sore, increasing pain or swelling that does not settle.",
    faqs: [
      { q: "Will my lips go lighter than my skin?", a: "The aim is a natural, even lip tone, not a very pale colour. Your doctor will plan realistic results with you." },
      { q: "Will the dark colour come back?", a: "It can, if the cause continues, for example smoking or sun. Sun protection and a good routine help keep results." },
      { q: "Is it painful?", a: "Numbing cream is used, and most people find the treatment tolerable." },
    ],
  },

  "exion-face": {
    inDetail: [
      "Exion Face is a device-based treatment for tightening and rejuvenating facial skin. It delivers controlled energy to the skin in planned zones. The skin heals by remodelling itself and building new collagen, which is what gives firmness and smoothness over time.",
      "How strong the treatment is, and how many sessions you need, depends on your concerns, such as fine lines, texture or loss of firmness. Your doctor will plan this with you and explain the settings.",
    ],
    visit: [
      "Your doctor assesses your skin and agrees the plan with you, including how deep the treatment will go.",
      "Your skin is cleaned, and numbing cream is applied if needed.",
      "The device is moved over the face in planned zones. You may feel warmth or a prickling feeling.",
      "A soothing product and sunscreen are applied, and you are told how to care for your skin.",
    ],
    before: [
      SUN_2W,
      "Pause retinoids and strong exfoliating products if your doctor asks you to.",
      "Come with clean skin, without make-up.",
    ],
    after: [
      "Redness and mild swelling are common. How long they last depends on the settings used, and your doctor will tell you what to expect.",
      "Be gentle with your skin, and use only the products you have been advised to.",
      SUNSCREEN,
    ],
    results: "Collagen builds gradually, so skin looks smoother and firmer over the weeks and months after treatment. Ageing continues naturally, so results are kept up with maintenance and sun protection.",
    tellDoctor: [
      "You are pregnant or breastfeeding",
      "You have a pacemaker, metal implants or other implanted devices",
      "You have an active skin infection or cold sores",
      "You take or recently took isotretinoin (a strong acne tablet)",
      "You tend to form thick scars (keloids)",
    ],
    sideEffects: [
      "Redness, warmth and swelling",
      "Tenderness or small marks, depending on the settings",
      "Rarely: dark patches, blisters or scarring",
    ],
    callUs: "blisters, increasing pain, pus, or marks that are not settling.",
    faqs: [
      { q: "Is it a facelift?", a: "No. It can improve firmness and fine lines, but it does not replace surgery for significant sagging." },
      { q: "Is there downtime?", a: "This depends on the settings. Your doctor will explain it for your plan." },
      { q: "How soon will I see a difference?", a: "Some people notice a fresher look soon after. Collagen-related improvement builds over weeks to months." },
    ],
  },

  emface: {
    inDetail: [
      "Emface is a needle-free, non-surgical treatment for the face. It combines two technologies: HIFES, which uses focused electromagnetic energy to make facial muscles contract and strengthen, and radiofrequency (RF), which gently warms and tightens the skin.",
      "As we age the muscles that support the face weaken and the skin loosens. Emface works on both, to lift and firm the cheeks, jowls and jawline. Applicators rest on the face, so there is no need for injections, and treated areas are planned with you.",
    ],
    visit: [
      "Your doctor examines your face, and checks you are suitable for the treatment.",
      "Jewellery and make-up are removed, and the skin is cleaned.",
      "Applicators are placed on the face and held in place. You feel warmth and a tapping or tightening feeling as the muscles work.",
      "The session ends, and you can usually go straight back to your day.",
    ],
    before: [
      "Remove all jewellery and metal from the face, ears and neck.",
      "Come with clean skin, without make-up.",
      "Tell the clinic if you have recently had Botox, fillers or other facial treatments.",
    ],
    after: [
      "Mild redness or warmth fades quickly. You may feel like the muscles of the face have worked, a little like after exercise.",
      "You can go back to normal activity straight away.",
      "Keep your skin moisturised and use sunscreen every day.",
    ],
    results: "Some people notice a lift and a firmer look soon after the first sessions. The best results build up over a full course, and continue to appear in the weeks after. Ageing continues, so occasional top-up sessions may help.",
    tellDoctor: [
      "You have a pacemaker, defibrillator or any other implanted electronic device",
      "You have metal implants, plates or screws in the face, or dental metal work near the area",
      "You are pregnant or breastfeeding",
      "You have had recent facial fillers, Botox or surgery",
      "You have a skin infection, open sores or a nerve condition in the area",
    ],
    sideEffects: [
      "Mild redness and warmth",
      "Temporary muscle tiredness or tenderness, like after a workout",
      "Occasionally: tingling, mild headache or a flushed feeling",
    ],
    callUs: "burns or blisters, increasing pain, or numbness that does not settle.",
    faqs: [
      { q: "Does it hurt?", a: "No injections or cuts are involved. Most people feel warmth and muscle contractions. You can ask for the intensity to be adjusted." },
      { q: "How long does each session take?", a: "Usually under an hour. Your doctor will confirm timing for your plan." },
      { q: "Will it replace Botox or fillers?", a: "It is a different approach: it works on muscle and skin firmness rather than relaxing muscles or adding volume. Some people combine treatments, which your doctor can advise on." },
      { q: "How long do results last?", a: "This varies between people. Top-up sessions may be recommended to keep the effect." },
    ],
  },

  "legend-pro": {
    inDetail: [
      "Legend Pro uses TriPollar radiofrequency (RF). Energy passes between three poles in the applicator and warms the deeper layers of skin to a controlled temperature. This signals the skin to repair itself and create new collagen and elastin.",
      "It is used for skin tightening, for fine lines and for improving texture, including acne scars. Because the effect comes from controlled heat rather than a wound on the surface, recovery is easy.",
    ],
    visit: [
      "Your doctor checks your skin and concerns, and that you are suitable for radiofrequency.",
      "Your skin is cleaned, and a gel is applied.",
      "The applicator is moved over the treatment area. You feel a deep, comfortable warmth.",
      "The gel is cleaned off, and sunscreen is applied.",
    ],
    before: [
      "Remove jewellery and metal near the area.",
      "Stay well hydrated, and come with clean skin.",
      "Avoid sunburn and tanning for a couple of weeks before.",
    ],
    after: [
      "Mild redness usually fades within a few hours. You can go back to normal activity.",
      "Keep your skin moisturised and use sunscreen every day.",
      "Avoid very hot showers, saunas and strong products for a day or two.",
    ],
    results: "Skin feels firmer and smoother gradually. Collagen builds up over the weeks after each session, so the best results are seen after a full course. Results are kept up with maintenance and sun protection.",
    tellDoctor: [
      "You have a pacemaker, defibrillator or any other implanted electronic device",
      "You have metal implants in the treatment area",
      "You are pregnant or breastfeeding",
      "You have an active skin infection, open sores or a skin condition in the area",
      "You have recently had fillers or surgery on the area",
    ],
    sideEffects: [
      "Redness and warmth, usually short-lived",
      "Temporary tenderness or swelling",
      "Rarely: blisters, burns or uneven skin tone",
    ],
    callUs: "blisters, burns, increasing pain, or numbness that does not settle.",
    faqs: [
      { q: "Is it painful?", a: "It feels like a deep warmth. The heat is adjusted to your comfort, and no needles are involved." },
      { q: "Can it help with acne scars?", a: "It can improve skin texture and mild scars through collagen building. Deeper scars may need other methods as well, which your doctor can plan." },
      { q: "How often are sessions?", a: "Sessions are spaced as your doctor plans, based on your skin and goals." },
    ],
  },

  "dermal-fillers": {
    inDetail: [
      "Dermal fillers are soft gels, most often made of hyaluronic acid (a substance the body already makes), that are injected under the skin. They replace lost volume, smooth deep lines, and shape areas such as the lips, cheeks, jawline and under-eyes.",
      "The aim is to look like yourself, rested and refreshed. A doctor plans the amount and the places, considers the structure of your whole face, and may suggest starting with a small amount. Hyaluronic acid fillers can be dissolved if needed.",
    ],
    visit: [
      "Your doctor discusses what you would like, examines your face, and agrees a plan, including how much filler you need and where.",
      "Your skin is cleaned and numbed. Many fillers also contain a local anaesthetic.",
      "Tiny amounts are injected with a fine needle or cannula, and shaped by hand.",
      "You are shown the result and given aftercare advice.",
    ],
    before: [
      "Avoid alcohol for a day before, to lower the chance of bruising.",
      "Ask your doctor before stopping any prescribed medicine. Do not start aspirin or similar painkillers or supplements such as fish oil on your own.",
      "Do not book it right before an important event. Allow some days for swelling or bruising to settle.",
    ],
    after: [
      "Mild swelling, tenderness and small bruises are common for a few days.",
      "Avoid pressing or rubbing the area, intense exercise, heat such as saunas, and alcohol for about a day, or as your doctor advises.",
      "Cold packs can be used, if your doctor agrees.",
      "Attend any follow-up visit so your doctor can check the result.",
    ],
    results: "You can see the improvement straight away, with the final look appearing after swelling settles, usually within a couple of weeks. Fillers last about 6–18 months, depending on the area and product, and are topped up as they gradually fade.",
    tellDoctor: [
      "You are pregnant or breastfeeding",
      "You take blood thinners, or have a bleeding or clotting problem",
      "You have had fillers before, and any reactions to them",
      "You have an allergy, especially to anaesthetics such as lidocaine",
      "You have active cold sores, acne or skin infection in the area",
      "You have an autoimmune condition",
    ],
    sideEffects: [
      "Swelling, redness, tenderness and bruising",
      "Lumps or unevenness that may settle or be massaged",
      "A cold sore breakout, if you are prone to them",
      "Rarely: infection, or a blocked blood vessel (vascular occlusion), which is an emergency",
    ],
    callUs: "severe or increasing pain, skin that turns white, grey or mottled, blisters, vision changes or a sudden headache. Contact the clinic or go to the nearest emergency department straight away, because these can be signs of a blocked blood vessel.",
    faqs: [
      { q: "Will it look natural?", a: "That is the aim. A conservative, step-by-step approach, with your doctor planning the amount and the position, helps keep a natural result." },
      { q: "Is it reversible?", a: "Hyaluronic acid fillers can be dissolved with an enzyme (hyaluronidase) if needed. Other filler types are different, so ask your doctor which is being used." },
      { q: "Does it hurt?", a: "Numbing is used, and many fillers contain an anaesthetic. Most people feel pressure and a pinch." },
      { q: "How long does the treatment take?", a: "It is usually done in a single visit. Your doctor will give you a time estimate for your plan." },
    ],
  },

  botox: {
    inDetail: [
      "Botox is a purified protein that temporarily relaxes muscles. When it is injected in tiny amounts into the muscles that cause expression lines, those muscles move less, and the skin over them smooths out. It is used for lines on the forehead, between the brows and around the eyes (crow's feet).",
      "It can also be used to slim a strong jaw (the masseter muscle) and to reduce heavy underarm sweating. Your doctor will aim for a natural look, with a softened rather than frozen face.",
    ],
    visit: [
      "Your doctor looks at your face at rest and as you frown, raise your brows and smile, and discusses what you would like.",
      "Your skin is cleaned, and the points to be treated are marked if needed.",
      "Very small injections are given with a fine needle. This usually takes only a few minutes.",
      "You are given aftercare advice and can go back to your day.",
    ],
    before: [
      "Avoid alcohol for a day before, to lower the chance of bruising.",
      "Ask your doctor before stopping any prescribed medicine. Do not start aspirin or similar painkillers or supplements such as fish oil on your own.",
      "Come with clean skin, without make-up if possible.",
    ],
    after: [
      "Stay upright for about four hours and do not lie flat.",
      "Do not rub or press the treated area, and avoid strenuous exercise and heat such as saunas for the rest of the day.",
      "Small bumps and redness settle within hours. Bruises, if any, fade in a few days.",
      "You can move your face normally. Do not wait for it to 'set'.",
    ],
    results: "The effect builds up over several days, with the full result at around two weeks. It lasts about 4–6 months, after which the muscles return to normal and treatment can be repeated.",
    tellDoctor: [
      "You are pregnant, planning pregnancy or breastfeeding",
      "You have a nerve or muscle condition such as myasthenia gravis",
      "You take antibiotics, muscle relaxants or blood thinners",
      "You have had Botox before, and any reaction or an allergy",
      "You have a skin infection at the treatment site",
    ],
    sideEffects: [
      "Small bumps, redness and bruising at the injection points",
      "Headache or a feeling of heaviness for a day or two",
      "Uneven effect, which can be corrected at review",
      "Rarely: a drooping eyelid or brow, which is temporary and settles as the product wears off",
    ],
    callUs: "an eyelid or brow droops, you see double, or the result looks uneven. If you have difficulty swallowing or breathing, or signs of an allergic reaction such as swelling of the face or a spreading rash, seek urgent medical care straight away.",
    faqs: [
      { q: "Will I look frozen?", a: "Not if the dose is planned well. The goal is softer lines while you keep natural expressions." },
      { q: "Does it hurt?", a: "The needle is very fine, and most people find it a quick pinch." },
      { q: "When can I see results?", a: "Usually within 3–5 days, with the full effect at around two weeks." },
      { q: "Is it addictive?", a: "No. If you stop, the muscles simply return to how they were. The lines come back gradually." },
    ],
  },

  "scalp-booster": {
    inDetail: [
      "A scalp booster delivers vitamins, amino acids and other nutrients into the scalp, where the hair follicles are. The aim is to support the follicles so the hair that grows is stronger and healthier, and shedding slows.",
      "It is often used for early thinning, weak or brittle hair, and as part of a wider plan. Because hair loss has many causes, such as nutrition, hormones, stress and medical conditions, your doctor will first look for the cause, and may advise tests as well.",
    ],
    visit: [
      "Your doctor examines your scalp and hair, asks about shedding and medical history, and may advise tests.",
      "The scalp is cleaned, and numbing cream may be applied for comfort.",
      "The solution is delivered into the scalp with tiny injections or microneedling.",
      "You are told how to care for your scalp and when to come back.",
    ],
    before: [
      "Wash your hair the day before, and do not use oil or styling products on the day.",
      "Tell the clinic about all medicines, vitamins and hair products you use.",
      "Ask your doctor before stopping any prescribed medicine.",
    ],
    after: [
      "The scalp may be tender, with mild redness or tiny bumps for a few hours to a day.",
      "Avoid washing your hair for about a day, or as your doctor advises.",
      "Avoid heavy exercise, swimming and strong hair products for a day.",
    ],
    results: "Hair fall often reduces first. Stronger, thicker-looking hair usually shows after a few months, and a course followed by occasional top-ups is typical. Results depend on the cause of the hair loss, and it works best when started early.",
    tellDoctor: [
      "You are pregnant or breastfeeding",
      "You have an active scalp infection, inflammation or open sores",
      "You take blood thinners or have a bleeding problem",
      "You have an allergy to any ingredient",
      "Your hair loss is sudden, patchy or painful, as it may need other tests and treatment",
    ],
    sideEffects: [
      "Tenderness, redness and tiny bumps for a short time",
      "Small spots of bleeding or bruising",
      "Temporary headache",
      "Rarely: infection",
    ],
    callUs: "severe pain, pus, spreading redness, fever or swelling of the scalp.",
    faqs: [
      { q: "Will it regrow hair on a bald area?", a: "No. It supports follicles that are still active. Areas where follicles are gone will not regrow with this treatment." },
      { q: "Can I combine it with other hair treatments?", a: "Often yes. Your doctor may combine it with medicines or other in-clinic treatments." },
      { q: "Is it painful?", a: "Numbing cream is used if needed. Most people find it tolerable." },
    ],
  },

  "gfc-hair": {
    inDetail: [
      "GFC (growth factor concentrate) is a refined form of PRP. A small sample of your own blood is taken and spun in a machine to separate out the growth factors, which are signals that help hair follicles grow. The concentrate is then placed in your scalp.",
      "Because it is made from your own blood, there is little risk of allergy. It is used for hair fall and thinning, and is often part of a longer plan, along with medicines and good scalp care.",
    ],
    visit: [
      "Your doctor examines your scalp and checks you are suitable.",
      "A small blood sample is taken from your arm, like a routine blood test.",
      "The sample is processed in a machine, which takes a short while.",
      "The concentrate is injected into the scalp or applied with microneedling, after numbing cream if needed.",
    ],
    before: [
      "Eat and drink normally, and stay well hydrated before your visit.",
      "Wash your hair the day before, and do not use oil or styling products.",
      "Ask your doctor before stopping any prescribed medicine. Do not start aspirin or similar painkillers on your own.",
    ],
    after: [
      "Mild tenderness, redness or swelling of the scalp for a day or so.",
      "Avoid washing your hair for about a day, or as your doctor advises.",
      "Avoid heavy exercise, swimming, saunas and strong hair products for a day.",
    ],
    results: "Hair fall often slows first, in the weeks after treatment. Improvement in thickness shows over a few months. Results differ between people and depend on the cause of hair loss. Maintenance sessions are usually advised.",
    tellDoctor: [
      "You have a blood disorder, low platelets or take blood thinners",
      "You have a scalp infection or inflammatory scalp condition",
      "You are pregnant or breastfeeding",
      "You have a serious illness, or are being treated for cancer",
      "You are unwell or have a fever on the day",
    ],
    sideEffects: [
      "Scalp tenderness, redness and swelling for a short time",
      "Small bruises at the blood-draw site or scalp",
      "Headache",
      "Rarely: infection",
    ],
    callUs: "severe pain, pus, spreading redness, fever or swelling of the scalp.",
    faqs: [
      { q: "How is GFC different from PRP?", a: "PRP uses the platelet-rich plasma from your blood. GFC is a more refined, concentrated version of the growth factors from it. Your doctor will explain which is better suited to you." },
      { q: "Will I need to give a lot of blood?", a: "No. Only a small sample is needed." },
      { q: "Is it safe?", a: "It uses your own blood, so allergic reactions are unlikely. As with any injection treatment, there is a small chance of bruising or infection." },
    ],
  },

  "prp-hair": {
    inDetail: [
      "PRP (platelet-rich plasma) uses your own blood. A small sample is spun to concentrate the platelets, which carry natural growth factors. When the PRP is placed in the scalp, these signals can wake up and strengthen weakened hair follicles.",
      "PRP is mainly used for early hair thinning, especially pattern thinning. It works on follicles that are still alive, so earlier treatment tends to give better results. It does not treat every kind of hair loss, so your doctor will check the cause first.",
    ],
    visit: [
      "Your doctor examines your scalp and hair and checks whether PRP is suitable.",
      "A small blood sample is taken from your arm.",
      "The sample is spun in a machine to separate the platelet-rich plasma.",
      "The PRP is injected into the scalp, after numbing cream if needed.",
    ],
    before: [
      "Eat normally and drink plenty of water beforehand.",
      "Wash your hair the day before, and do not use oil or styling products.",
      "Ask your doctor before stopping any prescribed medicine. Do not start aspirin or similar painkillers on your own.",
    ],
    after: [
      "The scalp may be tender, red or slightly swollen for a day.",
      "Avoid washing your hair for about a day, or as your doctor advises.",
      "Avoid strenuous exercise, swimming, saunas and strong products for a day.",
    ],
    results: "Hair fall often slows first, and improved thickness appears over a few months. Results vary, and repeat sessions are normally needed to keep the effect. PRP is often used together with other hair care advised by your doctor.",
    tellDoctor: [
      "You have a blood disorder, low platelets or take blood thinners",
      "You have a scalp infection or an inflammatory scalp condition",
      "You are pregnant or breastfeeding",
      "You have a serious illness, or are being treated for cancer",
      "You are unwell, or have a fever on the day",
    ],
    sideEffects: [
      "Scalp tenderness, redness and swelling for a short time",
      "Small bruises at the injection points",
      "Headache",
      "Rarely: infection",
    ],
    callUs: "severe pain, pus, spreading redness, fever or swelling of the scalp.",
    faqs: [
      { q: "Is PRP painful?", a: "Numbing cream is used if needed. Most people feel pricking and pressure but find it manageable." },
      { q: "Will my hair fall more at first?", a: "Some people notice a little extra shedding at first, which tends to settle. Tell your doctor if you are worried." },
      { q: "Can PRP stop hair loss completely?", a: "No treatment can promise this. PRP can slow hair loss and improve thickness in suitable people." },
    ],
  },

  "qr678-neo": {
    inDetail: [
      "QR678 Neo is a hair-regrowth treatment that uses a ready-mixed solution of growth factors. It is injected into the scalp to support weakened follicles, with the aim of reducing hair fall and improving density.",
      "It is used for male and female pattern hair loss and for diffuse thinning. It needs a series of sessions, and your doctor may combine it with medicines or other treatments. It is not suitable for every kind of hair loss, so your doctor will assess the cause first.",
    ],
    visit: [
      "Your doctor examines your scalp, discusses your hair history, and may advise tests.",
      "The scalp is cleaned, and numbing cream may be used.",
      "The solution is injected into the scalp in a pattern across the thinning areas.",
      "You are given aftercare advice and your follow-up schedule.",
    ],
    before: [
      "Wash your hair the day before, and do not use oil or styling products.",
      "Tell the clinic about all medicines, supplements and hair products you use.",
      "Ask your doctor before stopping any prescribed medicine.",
    ],
    after: [
      "The scalp may be tender, with mild redness or tiny bumps for a few hours to a day.",
      "Avoid washing your hair for about a day, or as your doctor advises.",
      "Avoid heavy exercise, swimming and strong hair products for a day.",
    ],
    results: "Reduced hair fall is often noticed first, and improved density follows over a few months. A full course is needed, and results vary between people. Maintenance may be advised to keep the benefit.",
    tellDoctor: [
      "You are pregnant or breastfeeding",
      "You have an active scalp infection or inflammation",
      "You take blood thinners or have a bleeding problem",
      "You have allergies, especially to injectable products",
      "Your hair loss is patchy, painful or sudden, as it may need other treatment",
    ],
    sideEffects: [
      "Tenderness, redness and tiny bumps for a short time",
      "Small bruises or spots of bleeding",
      "Headache",
      "Rarely: infection",
    ],
    callUs: "severe pain, pus, spreading redness, fever or swelling of the scalp.",
    faqs: [
      { q: "How is it different from PRP?", a: "PRP is made from your own blood. QR678 Neo is a ready-mixed solution of growth factors, so no blood sample is needed." },
      { q: "How many sessions will I need?", a: "A course, as listed above. Your doctor will set your plan." },
      { q: "Will my hair regrow completely?", a: "Results vary. The aim is less hair fall and better density. It cannot bring back follicles that are no longer active." },
    ],
  },

  "laser-hair-reduction": {
    inDetail: [
      "Laser hair reduction uses light energy that is absorbed by the dark pigment in the hair. The heat travels down to the follicle and damages it, so that over a series of sessions less hair grows back, and what returns is finer.",
      "Hairs grow in cycles, and the laser works best on hairs in the growing phase, which is why several sessions spaced weeks apart are needed. Different lasers suit different skin tones, so your doctor chooses the device and settings for your skin and hair.",
    ],
    visit: [
      "Your doctor checks your skin tone, hair colour and thickness, and whether hormones may be involved.",
      "The area is shaved if needed and cleaned, and a cooling gel may be applied.",
      "The laser is passed over the area in pulses. Each feels like a quick snap or sting, with cooling to keep it comfortable.",
      "A soothing product is applied. Smaller areas take minutes, and larger areas take longer.",
    ],
    before: [
      "Shave the area a day before. Do not wax, thread, pluck or use hair-removal creams for about four weeks before, because the laser needs the hair root in place.",
      SUN_2W,
      "Do not use self-tanner, and tell your doctor about any medicines that make skin light-sensitive.",
    ],
    after: [
      "Redness and small bumps around each hair usually fade within hours to a day.",
      "Avoid hot baths, saunas, scrubs and sun on the area for a day or two.",
      SUNSCREEN,
      "Treated hairs may shed over the next week or two, which can look like new hair growth. Do not pluck or wax. Shave only.",
    ],
    results: "Hair becomes sparser, finer and slower growing over the course. Many people see a good reduction, but it is called 'reduction' because some hair can return, especially with hormonal causes such as PCOS. Light, grey and white hair respond poorly. Occasional top-ups may be needed.",
    tellDoctor: [
      "You are pregnant",
      "You have a recent tan or sunburn",
      "You take medicines that make skin sensitive to light",
      "You have a tattoo or permanent make-up in the area",
      "You have hormonal conditions such as PCOS, or thyroid problems",
      "You get cold sores (for treatment near the lips)",
    ],
    sideEffects: [
      "Redness and small raised bumps around hairs",
      "Mild tenderness or a feeling like sunburn",
      "Darkening or lightening of the skin (more likely when tanned)",
      "Rarely: blisters, burns, or more hair growth in nearby areas",
    ],
    callUs: "blisters, burns, increasing pain, or patches that are getting darker or paler.",
    faqs: [
      { q: "Is it permanent?", a: "It gives a long-lasting reduction, and many people enjoy hair-free skin for a long time, but some regrowth is possible. Hormonal conditions can bring hair back." },
      { q: "Does it hurt?", a: "Most people feel a quick snap with cooling. Sensitive areas such as the underarms and bikini line feel stronger." },
      { q: "Can men have it?", a: "Yes. It is popular for the face, back, chest and shoulders." },
      { q: "Is it safe for Indian skin?", a: "Yes, when the right laser and settings are chosen. That is why the clinic uses different devices and your doctor checks your skin first." },
    ],
  },

  "emsculpt-neo": {
    inDetail: [
      "Emsculpt Neo is a non-surgical body-contouring device. It uses two technologies together. Radiofrequency (RF) warms the tissue under the skin and breaks down fat cells. HIFEM (high-intensity focused electromagnetic energy) causes strong muscle contractions, more than a person can do voluntarily, which strengthens and tones the muscle.",
      "It is used on areas such as the abdomen, arms and thighs, to reduce fat and build muscle tone. It is for contouring, not for weight loss, and works best for people who are already close to a healthy weight.",
    ],
    visit: [
      "Your doctor assesses the area and checks you are suitable, including any implants or medical conditions.",
      "You remove jewellery and metal objects, and lie comfortably.",
      "Applicators are strapped to the area. You feel warmth and strong muscle contractions, which build up in intensity.",
      "Each session lasts about half an hour, and you can usually go straight back to your day.",
    ],
    before: [
      "Remove all metal, including jewellery, belts and anything in your pockets.",
      "Wear comfortable clothes, and stay well hydrated.",
      "Tell your doctor about any implants, and any medical conditions or recent surgery.",
    ],
    after: [
      "Your muscles may feel sore, as after a hard workout, for a day or two. The area may be slightly red or warm.",
      "Drink plenty of water, and keep up a balanced diet and regular activity.",
      "You can return to normal activity straight away, with gentle exercise if you feel stiff.",
    ],
    results: "Changes in tone and measurements build up over a full course and continue for some weeks after the last session. Results last best with a healthy diet and regular exercise. It is not a substitute for weight loss.",
    tellDoctor: [
      "You are pregnant or breastfeeding",
      "You have a pacemaker, drug pump or any electronic implant",
      "You have metal implants, or a coil/IUD, in or near the area",
      "You have a hernia, or have had recent surgery on the area",
      "You have a heart condition, fever or a serious illness",
    ],
    sideEffects: [
      "Muscle soreness and fatigue, as after a hard workout",
      "Warmth and mild redness of the skin",
      "Occasionally: cramping or tenderness, which settles",
      "Rarely: skin burns or blistering",
    ],
    callUs: "burns or blisters, severe pain, or swelling or a lump in the area.",
    faqs: [
      { q: "Will I lose weight?", a: "No. Emsculpt Neo is not a weight-loss treatment. It reduces localised fat and tones muscle." },
      { q: "Does it hurt?", a: "It is not usually painful, but the muscle contractions feel very strong. The intensity is raised gradually to what you are comfortable with." },
      { q: "Do I need to exercise?", a: "It helps keep the results. A healthy diet and regular exercise are recommended." },
      { q: "How soon will I see results?", a: "Some people see early changes after a few weeks, with fuller results after the whole course." },
    ],
  },

  "tattoo-removal": {
    inDetail: [
      "Tattoo ink sits deep in the skin, in cells that the body does not easily clear. The PicoCare laser sends extremely short bursts of energy, in picoseconds, which shatter the ink into tiny particles. Over the following weeks, your body's immune system removes them, so the tattoo fades with each session.",
      "How well a tattoo fades depends on its colour, depth, size, age and your skin. Black and dark blue inks respond best. Some colours, such as light greens, yellows and white, can be harder to remove. Your doctor will give you a realistic idea during your consultation.",
    ],
    visit: [
      "Your doctor examines the tattoo, asks how and when it was done, and explains what can be expected. A test spot may be suggested for some inks.",
      "Numbing cream may be applied, and you are given protective eyewear.",
      "The laser is passed over the tattoo. Each pulse feels like a sharp snap, and the area may turn white briefly.",
      "A dressing or ointment is applied, and you are given aftercare instructions.",
    ],
    before: [
      "Avoid sun and tanning on the area for about two weeks before.",
      "Do not use self-tanner, and do not scratch or irritate the area.",
      "Tell your doctor if you take any medicines, or if the skin around the tattoo is irritated.",
    ],
    after: [
      "The area may look red, swollen or bruised, and may blister or form scabs. This is part of the healing.",
      "Keep the area clean. Use only the ointment or dressing your doctor advises.",
      "Do not pick scabs or blisters, and avoid soaking, scrubbing and sun.",
      "Cover the area with a high-SPF sunscreen once it has healed.",
    ],
    results: "The tattoo fades gradually, and each session removes part of the ink. A gap of about 4–6 weeks is needed between sessions so the body can clear the ink. Many tattoos fade a great deal, but complete removal cannot always be promised, and faint ghost marks can remain.",
    tellDoctor: [
      "You are pregnant or breastfeeding",
      "You have a recent tan or sunburn on the area",
      "You tend to form thick scars (keloids) or heal slowly",
      "You have a skin infection or active skin condition near the tattoo",
      "You have a cosmetic tattoo (such as eyebrows or lips), as some inks can darken",
    ],
    sideEffects: [
      "Redness, swelling, blisters and scabbing in the days after",
      "Temporary darkening or lightening of the skin",
      "Ink that fades only partly",
      "Rarely: infection or scarring",
    ],
    callUs: "increasing pain, pus, fever, spreading redness, or blisters that are not healing.",
    faqs: [
      { q: "Does it hurt?", a: "It feels like a sharp snap or hot rubber band. Numbing cream can help. Your doctor can discuss options if you are sensitive." },
      { q: "How many sessions will I need?", a: "As listed above, depending on size, depth and colour. Your doctor will estimate this after examining the tattoo." },
      { q: "Can I remove a tattoo completely?", a: "Many fade a great deal, but complete removal depends on the tattoo and cannot always be guaranteed." },
      { q: "Can colour tattoos be removed?", a: "Yes, but some colours respond better than others. Your doctor will explain what to expect for yours." },
    ],
  },
};

export const getServiceDetail = (slug: string) => SERVICE_DETAILS[slug];
