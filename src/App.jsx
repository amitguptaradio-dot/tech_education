import { useState } from "react";

const QUIZ_QUESTIONS = [
  { id:1, domain:"Medications & HR Control", question:"What is the target heart rate for coronary CTA acquisition according to SCCT guidelines?", options:["≤50 bpm","≤60 bpm","≤70 bpm","≤75 bpm"], answer:1, explanation:"A target heart rate of ≤60 bpm is usually appropriate. However, scanning at a higher heart rate may be acceptable depending on scanner parameters if the 60 bpm target cannot be reached." },
  { id:2, domain:"Medications & HR Control", question:"A patient is on chronic beta-blocker therapy but presents with HR of 72 bpm. Which medication is MOST effective for additional HR reduction in this scenario?", options:["Additional oral metoprolol 50 mg","IV metoprolol 5 mg","Oral ivabradine","Verapamil 240 mg"], answer:2, explanation:"Ivabradine has been shown to be more effective than metoprolol in patients already on chronic beta-blocker therapy, producing stronger HR reduction in this subgroup." },
  { id:3, domain:"Medications & HR Control", question:"How long before coronary CTA acquisition should nitroglycerin be administered to ensure maximal vasodilatory effect?", options:["1 minute","2 minutes","5 minutes","10 minutes"], answer:2, explanation:"Nitroglycerin (400-800 mcg sublingual) should be given approximately 5 minutes before contrast acquisition. Its vasodilatory effect lasts only 20-30 minutes." },
  { id:4, domain:"Medications & HR Control", question:"Which of the following is an ABSOLUTE contraindication to nitroglycerin administration before coronary CTA?", options:["Systolic BP of 105 mmHg supine","Recent use of sildenafil within 24 hours","Mild aortic stenosis","Resting heart rate of 55 bpm"], answer:1, explanation:"Nitroglycerin is contraindicated if the patient has recently taken a PDE5 inhibitor (sildenafil, vardenafil, tadalafil). The combination can cause severe, life-threatening hypotension." },
  { id:5, domain:"Medications & HR Control", question:"What is the maximum recommended cumulative IV metoprolol dose when titrating on the scanner table?", options:["10 mg","15 mg","20-25 mg","40 mg"], answer:2, explanation:"IV metoprolol is given in 5 mg increments every 5 minutes with BP monitoring. The typical maximum cumulative dose is 20-25 mg." },
  { id:6, domain:"Medications & HR Control", question:"What is the key advantage of esmolol over IV metoprolol for intra-procedural HR control?", options:["Lower cost and wider availability","Rapid onset (1-4 min) and very short half-life (4-9 min)","Can be given orally","Effective in atrial fibrillation"], answer:1, explanation:"Esmolol has a rapid onset of 1-4 minutes and a very short half-life of 4-9 minutes, avoiding prolonged side effects seen with IV metoprolol (half-life 3-4 hours)." },
  { id:7, domain:"Medications & HR Control", question:"A patient presents with a resting heart rate of 58 bpm. Should beta-blockade be given?", options:["No - target HR is already achieved","Yes - a low dose still helps reduce heart rate variability","Yes - must achieve <=50 bpm before scanning","No - beta-blockers only for HR >75 bpm"], answer:1, explanation:"While HR reduction may not be strictly needed, many advocate giving a low dose of beta-blocker even at low resting HR to reduce heart rate variability and improve image quality." },
  { id:8, domain:"Medications & HR Control", question:"In which patient is ivabradine INEFFECTIVE for heart rate reduction?", options:["Patient on chronic beta-blocker therapy","Patient with mild COPD","Patient in atrial fibrillation","Patient with mild renal impairment"], answer:2, explanation:"Ivabradine directly inhibits the I(f) current in SA node cells. It is ineffective in patients NOT in sinus rhythm (e.g., atrial fibrillation) because there is no normal SA node activity to inhibit." },
  { id:9, domain:"Medications & HR Control", question:"How many hours before coronary CTA should patients avoid caffeine?", options:["4 hours","6 hours","12 hours","24 hours"], answer:2, explanation:"Patients should avoid caffeine (coffee, tea, energy drinks, soda) for 12 hours prior to the exam in the non-acute setting, as caffeine hinders heart rate reduction efforts." },
  { id:10, domain:"Medications & HR Control", question:"Which beta-blocker is preferred in a patient with significant hepatic dysfunction?", options:["Metoprolol (hepatic clearance)","Atenolol (renal clearance)","Esmolol (ultra-short acting)","Propranolol (non-selective)"], answer:1, explanation:"Atenolol is preferred in hepatic dysfunction because it is cleared renally, not hepatically. The opposite applies for renal impairment - prefer metoprolol over atenolol." },
  { id:11, domain:"Medications & HR Control", question:"Who is responsible for documenting nitroglycerin administration per SCCT guidelines?", options:["Ordering physician","Radiologist interpreting the scan","Technologist performing the scan","Nursing staff only"], answer:2, explanation:"Per SCCT guidelines, the use of nitroglycerin should be documented by the technologist and reported by the interpreting physician." },
  { id:12, domain:"Medications & HR Control", question:"What oral metoprolol dose is typically given 1 hour before coronary CTA for a patient with resting HR of 70-80 bpm?", options:["25 mg","50-100 mg","150 mg","200 mg"], answer:1, explanation:"The most common approach uses oral metoprolol with staggered dosing based on resting HR, typically 50-100 mg PO 1 hour prior to the scan, followed by supplemental IV beta-blocker if target HR is not achieved." },
  { id:13, domain:"Patient Screening & Contraindications", question:"Which of the following is a contraindication to coronary CTA?", options:["BMI of 28","Known severe anaphylactic contrast reaction","Stable heart rate of 62 bpm","Age over 70 years"], answer:1, explanation:"Known severe/anaphylactic contrast reaction is a contraindication. Others include pregnancy, clinical instability, inability to cooperate with breath-hold, and significant renal impairment." },
  { id:14, domain:"Patient Screening & Contraindications", question:"At what estimated GFR threshold does contrast-induced nephropathy (CIN) risk become significantly elevated?", options:["eGFR < 90","eGFR < 60","eGFR < 45","eGFR < 30"], answer:1, explanation:"CIN risk increases significantly when eGFR < 60 cc/min/m2, especially combined with other comorbidities such as reduced LVEF (<40%) and diabetes." },
  { id:15, domain:"Patient Screening & Contraindications", question:"Why should metformin be suspended >=48 hours AFTER (not before) contrast administration?", options:["Metformin is nephrotoxic","If contrast causes renal failure, metformin accumulates causing lactic acidosis","Metformin interferes with iodine uptake","It increases heart rate"], answer:1, explanation:"Metformin itself is not nephrotoxic, but is exclusively renally cleared. If iodinated contrast precipitates AKI, toxic metformin accumulation can cause lactic acidosis. Suspension is POST-scan." },
  { id:16, domain:"Patient Screening & Contraindications", question:"What is the preferred IV access site for coronary CTA?", options:["Left antecubital - closer to heart","Right antecubital - avoids streak from left brachiocephalic vein","Hand veins - easiest access","Central line - most reliable"], answer:1, explanation:"The right antecubital vein is preferred. Left antecubital injection passes contrast through the left brachiocephalic vein, which can produce streak artifact degrading image quality." },
  { id:17, domain:"Patient Screening & Contraindications", question:"Which pre-test food/fluid instruction is correct?", options:["NPO for 8 hours","No food 3-4 hrs; water/clear non-caffeinated fluids allowed until scan","Full liquid diet up to 2 hours before","No restrictions except caffeine"], answer:1, explanation:"Patients should have no food for 3-4 hours before the exam but may drink water or clear, non-caffeinated fluids until exam time. Adequate hydration is important for renal protection." },
  { id:18, domain:"Patient Screening & Contraindications", question:"What IV catheter gauge is typically required in adults for contrast injection rates of 4-7 cc/sec?", options:["22 gauge","20 gauge","18 gauge","16 gauge"], answer:2, explanation:"An 18-gauge catheter is often necessary in adults for rates of 4-7 cc/sec. A 20-gauge may be sufficient in smaller patients. Pediatric patients typically use 22-gauge." },
  { id:19, domain:"Acquisition & Radiation Dose", question:"Which acquisition mode is the first-choice protocol for patients with regular HR <=60 bpm?", options:["Retrospective ECG-gated helical","Prospective ECG-triggered axial","High-pitch spiral","Free-breathing wide-detector"], answer:1, explanation:"Prospective ECG-triggered axial acquisition is the recommended first-choice protocol. The X-ray tube activates only during a pre-specified cardiac phase, providing up to 90% radiation savings vs retrospective gating." },
  { id:20, domain:"Acquisition & Radiation Dose", question:"When is retrospective ECG-gated helical acquisition MOST appropriate?", options:["All patients with HR < 60 bpm for best quality","Regular rhythm low HR when dose reduction is priority","Irregular rhythms, high HR, or when functional analysis is needed","All pediatric patients"], answer:2, explanation:"Retrospective ECG-gating is used for irregular rhythms, high heart rates, or when ventricular/valvular function evaluation is needed. ECG-based tube current modulation must always be applied." },
  { id:21, domain:"Acquisition & Radiation Dose", question:"For a patient weighing 88 kg with BMI 27, what kVp adjustment is recommended?", options:["140 kVp for better tissue penetration","120 kVp (standard)","Reduce to 100 kVp","Reduce to 70 kVp"], answer:2, explanation:"Tube potential should be reduced from 120 kVp to 100 kVp when weight < 100 kg AND BMI < 30 kg/m2, especially with modern iterative reconstruction techniques." },
  { id:22, domain:"Acquisition & Radiation Dose", question:"What radiation dose metric should be used for documentation in coronary CTA?", options:["CTDIvol alone","DLP (dose-length product) in mGy-cm","Effective dose in mSv only","Weight-adjusted tube current (mAs)"], answer:1, explanation:"DLP accounts for weighted CTDIvol, scan length, and pitch/overlap - making it the preferred metric. CTDIvol alone does not account for scan length." },
  { id:23, domain:"Acquisition & Radiation Dose", question:"What is the THREE-FOLD purpose of the test breath-hold?", options:["Check IV patency, assess contrast allergy, and measure HR","Ensure breath-hold quality (no Valsalva), confirm timing, and observe HR/rhythm during hold","Train Valsalva, assess lung volumes, test cooperation","Confirm scanner calibration, position scout, check ECG leads"], answer:1, explanation:"The test breath-hold serves: (1) ensure quality - patient should NOT Valsalva; (2) ensure adequate timing; and (3) observe HR and rhythm fluctuations during the breath-hold exercise." },
  { id:24, domain:"Acquisition & Radiation Dose", question:"What is the standard scan range for coronary CTA of native coronary arteries?", options:["Aortic arch to cardiac apex","Tracheal bifurcation/mid left pulmonary artery to just below lower cardiac border","Clavicles to diaphragm","Full chest including lung apices"], answer:1, explanation:"The scan range typically starts at the tracheal bifurcation or mid-level of the left pulmonary artery and ends just below the lower cardiac border (~12-15 cm). Limiting range reduces radiation dose." },
  { id:25, domain:"Patient Positioning & ECG", question:"What is the preferred patient position for coronary CTA?", options:["Prone, arms at sides","Supine, arms raised above the head - removes humeri from FOV","Left lateral decubitus","Supine, arms at sides for comfort"], answer:1, explanation:"Supine with arms raised above the head removes the humeri from the FOV, reducing streak artifact and image noise. Table height should center the heart in the gantry." },
  { id:26, domain:"Patient Positioning & ECG", question:"What ECG signal issue can cause FALSE TRIGGERING during gated cardiac CT?", options:["R-peak much higher than T-wave","Baseline noise lower than 5% of R-peak","T-wave amplitude similar in range to R-peak amplitude","HR variability less than 5 bpm"], answer:2, explanation:"If T-wave amplitude is similar to R-peak amplitude, the scanner may falsely trigger on the T-wave instead of the R-peak. Reposition ECG leads until a steep, high-amplitude R-peak is obtained." },
  { id:27, domain:"Patient Positioning & ECG", question:"Why should the contrast injection pump approach the patient from the CRANIAL side?", options:["Easier for technologist monitoring","Prevents the line from crossing through the gantry and producing streak artifact","Reduces air embolism risk","Allows higher injection rates"], answer:1, explanation:"If the IV line crosses through the gantry bore, it produces streak artifact in the images. Approaching from the cranial side keeps the line entirely outside the scan volume." },
  { id:28, domain:"Patient Positioning & ECG", question:"Which contrast injection protocol is preferred to reduce streak artifact from dense contrast in the right atrium?", options:["Single-phase contrast at maximum rate","Biphasic - contrast bolus followed by saline flush","Slow diluted contrast throughout","Undiluted contrast injection over 30 seconds"], answer:1, explanation:"A biphasic injection (contrast at 5-7 cc/sec followed by ~40-50 cc saline) washes out dense contrast from the right heart, reducing streak artifact. Triphasic is used when right heart opacification is also desired." },
];

const CASES = [
  { id:1, title:"Case 1: The Tachycardic Patient", domain:"Medications & HR Control", scenario:"A 58-year-old male arrives for coronary CTA. Resting HR is 82 bpm. No asthma or COPD history. Current medications include lisinopril and atorvastatin. He reports taking sildenafil 6 hours ago.", question:"What is the MOST appropriate next step?", options:["Administer oral metoprolol 100 mg and proceed in 1 hour","Administer sublingual nitroglycerin now, then proceed","Postpone nitroglycerin; administer oral metoprolol; reschedule nitroglycerin when PDE5 inhibitor is cleared","Proceed immediately - HR will decrease when supine"], correct:2, explanation:"Nitroglycerin is CONTRAINDICATED when a PDE5 inhibitor (sildenafil, tadalafil, vardenafil) has been taken recently - the combination causes severe potentially life-threatening hypotension. Beta-blockade with metoprolol is appropriate here (no contraindications present). Nitroglycerin must be withheld.", pearl:"Always screen for PDE5 inhibitor use BEFORE preparing nitroglycerin. This is a potentially life-threatening drug interaction - ask every patient." },
  { id:2, title:"Case 2: The Asthmatic Patient", domain:"Medications & HR Control", scenario:"A 64-year-old woman referred for coronary CTA. Resting HR is 76 bpm. History of asthma - uses albuterol inhaler regularly. You need to lower her heart rate.", question:"What is the most appropriate heart rate management strategy?", options:["IV metoprolol 5 mg - cardioselective, safe in all asthma","Oral metoprolol 100 mg - low dose minimizes bronchospasm risk","Ivabradine - lowers HR without affecting bronchomotor tone; preferred when beta-blockers are contraindicated","Verapamil 240 mg - strong calcium channel blocker alternative"], correct:2, explanation:"Beta-blockers should NOT be used in patients with active bronchospastic disease (asthma on beta-agonist inhalers). Ivabradine is ideal - it lowers HR via SA node I(f) current inhibition without affecting bronchomotor tone, myocardial contractility, or AV conduction.", pearl:"Key screening question: 'Do you use an inhaler?' If YES and it's a beta-agonist -> no beta-blockers -> ivabradine is your agent." },
  { id:3, title:"Case 3: The High-Risk Kidneys", domain:"Patient Screening & Contraindications", scenario:"71-year-old diabetic male with CKD referred for coronary CTA. Last eGFR 2 weeks ago was 52. Currently taking metformin, aspirin, and ibuprofen for back pain.", question:"Which set of interventions is MOST complete before proceeding?", options:["Obtain current eGFR; hold NSAIDs 48 hrs pre-scan; hold metformin >=48 hrs POST-scan; consider IV pre-hydration","Obtain current eGFR and proceed - eGFR 52 is above the threshold of 30","Hold metformin before the scan only; NSAIDs don't affect contrast nephropathy","Cancel - CKD is an absolute contraindication to coronary CTA"], correct:0, explanation:"This patient has multiple CIN risk factors: eGFR <60, diabetes, elderly, male, and on NSAIDs. Correct approach: (1) Confirm current eGFR. (2) Hold NSAIDs 48 hrs before. (3) Hold metformin >=48 hrs AFTER scan. (4) IV pre-hydration per institutional protocol. CKD is a RELATIVE contraindication, not absolute.", pearl:"Metformin rule is POST-scan, not pre-scan. NSAIDs are nephrotoxic and should be held before. Hydration is the single most important CIN prevention measure." },
  { id:4, title:"Case 4: The Tricky ECG", domain:"Patient Positioning & ECG", scenario:"55-year-old man on the scanner table. ECG leads applied. HR 58 bpm, rhythm regular. You notice the T-wave amplitude appears nearly as tall as the R-peak on the monitor.", question:"What is your NEXT step?", options:["Proceed - HR and rhythm are acceptable for prospective acquisition","Reposition ECG leads to achieve steeper R-peak with higher amplitude and lower baseline noise","Switch to retrospective gating to compensate for the T-wave issue","Administer beta-blocker to reduce T-wave amplitude"], correct:1, explanation:"When T-wave amplitude is similar to R-peak amplitude, the scanner may falsely trigger on the T-wave instead of the R-peak, causing gating errors and motion artifact throughout the scan. The correct action is repositioning ECG leads.", pearl:"Before every scan: inspect the ECG trace carefully. You need a clearly dominant R-peak distinctly higher than the T-wave. Alcohol wipe and shaving the electrode site improves contact significantly." },
  { id:5, title:"Case 5: Almost-at-Target HR", domain:"Medications & HR Control", scenario:"Patient given oral metoprolol 100 mg one hour ago. On the table after the test breath-hold, HR is 68 bpm. You administer 5 mg IV metoprolol, wait 5 minutes. HR is now 63 bpm. Cardiologist would like you to proceed.", question:"What should you do?", options:["Proceed - 63 bpm is close enough to target for most modern scanners","Administer another 5 mg IV metoprolol to achieve strict <=60 bpm before proceeding","Evaluate scanner capabilities: if platform allows <=63 bpm proceed; otherwise consider one more 5 mg IV dose if BP allows","Cancel and reschedule - target HR was not achieved"], correct:2, explanation:"SCCT guidelines state that scanning above 60 bpm may be acceptable depending on scanner parameters. Many modern scanners (dual-source, wide detector) acquire diagnostic images at 60-70 bpm. The decision should weigh HR achieved, scanner capability, and BP tolerance for additional medication.", pearl:"Know your scanner's capabilities. The '<=60 bpm' target is guideline-based but not absolute. Clinical judgment, scanner platform, and patient safety all factor into the go/no-go decision." },
];

const CHECKLIST_STEPS = [
  { phase:"Initial Screening", color:"blue", items:[
    { label:"Contrast contraindications", detail:"Severe/anaphylactic contrast allergy? Renal impairment? Check eGFR if indicated (elderly, CKD, diabetes).", warning:"If severe allergy -> pre-medicate or abort. If eGFR <60 -> CIN prevention protocol." },
    { label:"Beta-blocker contraindications", detail:"Active bronchospasm? Asthma on beta-agonist inhaler? Decompensated HF? HR <50 with SBP <100? Allergy?", warning:"If YES -> consider ivabradine instead of beta-blockers." },
    { label:"PDE5 inhibitor screening", detail:"Has patient taken sildenafil (Viagra), tadalafil (Cialis), or vardenafil (Levitra) within 24-48 hours?", warning:"If YES -> HOLD nitroglycerin. Risk of life-threatening hypotension." },
    { label:"Pregnancy screening", detail:"Women of child-bearing age: screen per institutional protocol. Low fetal radiation exposure from chest CT, but indication must be critically reviewed.", warning:"Pregnant: consider alternatives; if proceeding, document indication carefully." },
    { label:"Current medications review", detail:"Metformin (hold >=48 hrs POST scan); NSAIDs (hold 48 hrs PRE scan); chronic beta-blockers (may need supplementation, not substitution).", warning:"NSAIDs -> reduce renal blood flow. Metformin -> lactic acidosis risk if AKI occurs post-contrast." },
    { label:"Breath-hold assessment", detail:"Can patient hold breath for 5-15 seconds? Assess respiratory status. Severe COPD may limit compliance.", warning:"Cannot comply with breath-hold -> exam is relatively contraindicated." },
    { label:"Baseline HR and BP documented", detail:"Measure resting HR (preferably during inspiration) and blood pressure BEFORE any medications are given.", warning:"Document baseline before giving ANY beta-blockers or nitroglycerin." },
  ]},
  { phase:"Pre-Procedure Medications", color:"purple", items:[
    { label:"Caffeine restriction confirmed", detail:"No caffeine for 12 hours before exam (coffee, tea, soda, energy drinks, energy/diet pills).", warning:"Caffeine counteracts heart rate reduction efforts." },
    { label:"Oral metoprolol administered (if indicated)", detail:"Standard dose 50-100 mg PO, 1 hour before scan, titrated to presenting resting HR. Use IMMEDIATE-RELEASE only - not ER/XL formulations.", warning:"Slow-release formulations -> unpredictable absorption timing. Do NOT use before coronary CTA." },
    { label:"IV access established", detail:"18G or larger in RIGHT antecubital vein preferred. Confirm patency with saline flush at intended injection rate. Avoid hand veins. No central lines unless labeled for power injection.", warning:"Left antecubital -> streak artifact risk via left brachiocephalic vein." },
    { label:"On-table HR re-assessment & IV beta-blocker (if needed)", detail:"Check HR after oral premedication. If still above target: IV metoprolol 5 mg, monitor 5 min, repeat up to max 20-25 mg total. Document all doses, timing, and BP before each dose.", warning:"Monitor BP before EACH IV dose. Stop if SBP <100 mmHg or HR <50 bpm." },
    { label:"Nitroglycerin administration", detail:"400-800 mcg sublingual (tablet or metered spray) given EXACTLY 5 minutes before contrast acquisition. Effect lasts 20-30 min only. Document dose, time, and BP before giving.", warning:"ONLY if PDE5 inhibitor screening is NEGATIVE. Check SBP before administering." },
  ]},
  { phase:"Scanner Preparation", color:"green", items:[
    { label:"Patient positioning", detail:"Supine, both arms raised above head. Center heart in gantry (horizontal laser at anterior 1/3 to middle 1/3 junction of thorax). Bring IV pump from CRANIAL side - line must NOT cross through gantry.", warning:"Arms at sides -> humeri streak artifacts. IV line crossing gantry -> severe streak artifact." },
    { label:"ECG lead placement & signal quality confirmed", detail:"Place leads outside lower 2/3 of chest (outside imaging FOV). Clean skin with alcohol; shave if needed. Verify: steep R-peak upslope, high R-peak amplitude, T-wave amplitude distinctly LOWER than R-peak, minimal baseline noise.", warning:"T-wave ~= R-peak height -> false triggering. Reposition leads before any scan step." },
    { label:"Breath-hold training completed on table", detail:"Perform test breath-hold after ECG placement while patient is on scanner table. Confirm: (1) no Valsalva maneuver, (2) adequate duration, (3) stable HR/rhythm during hold. Use identical commands for ALL subsequent scan steps.", warning:"Cannot comply with breath-hold commands -> exam should NOT proceed." },
    { label:"Scout / topogram acquired", detail:"AP scout during inspiratory breath-hold (same command as CTA). Confirm scan range: tracheal bifurcation or mid left pulmonary artery -> just below lower cardiac border (~12-15 cm).", warning:"Minimizing scan range directly reduces radiation dose. Do not extend range unnecessarily." },
  ]},
  { phase:"Contrast & Acquisition", color:"orange", items:[
    { label:"Calcium score scan (if planned)", detail:"Non-enhanced, prospective ECG-triggered axial acquisition. Optimal phase 65-80% R-R interval. Review score before proceeding with CTA - discuss with physician if Agatston >600-1000.", warning:"Extensive calcium may predict non-diagnostic CTA segments - consider discussing before contrast injection." },
    { label:"Bolus timing method selected", detail:"Bolus tracking (automated threshold trigger in aorta) OR test bolus (10-20 cc test injection + 50 cc saline, then generate time-attenuation curve). Empiric timed scans (no tracking) are NOT recommended.", warning:"Consistent bolus timing method -> reproducible coronary opacification." },
    { label:"Contrast injection parameters confirmed", detail:"High iodine concentration (270-400 mg I/cc). Injection rate 5-7 cc/sec adults. Biphasic (contrast then 40-50 cc saline) preferred. Total volume typically 50-120 cc. Warm contrast to reduce viscosity.", warning:"Lower injection rates acceptable for small patients or 20G lines. Warm contrast -> easier injection at high rates." },
    { label:"kVp and mA optimized for patient", detail:"Weight <100 kg AND BMI <30 -> reduce to 100 kVp. Very small/pediatric -> consider 80 kVp. Apply automatic tube current modulation if available. Document kVp, mAs, and DLP for every scan.", warning:"Higher kVp = proportionally more dose (dose proportional to kVp squared). Always use lowest kVp that maintains diagnostic image quality." },
    { label:"Acquisition mode selected per HR and indication", detail:"HR <=60, regular -> Prospective ECG-triggered axial (default). Dual-source + HR <=60, regular -> High-pitch spiral (lowest dose). Irregular/high HR or function needed -> Retrospective ECG-gated + tube current modulation.", warning:"Retrospective gating = highest dose mode. ALWAYS apply ECG-based tube current modulation when using it." },
    { label:"Post-scan image review BEFORE dismissing patient", detail:"Review axial images immediately while patient is STILL ON TABLE. Confirm diagnostic image quality. If suboptimal: ECG edit, reconstruct different cardiac phases, or consider repeat acquisition.", warning:"Dismissing the patient before confirming quality may require an inconvenient repeat exam with additional contrast and radiation." },
  ]}
];

const REFERENCE_DATA = {
  medications:[
    { name:"Oral Metoprolol", dose:"50-100 mg PO", timing:"1 hour before scan", onset:"~60-90 min", duration:"3-4 hrs", notes:"First-line agent. Use immediate-release formulation only. Titrate dose to presenting HR." },
    { name:"IV Metoprolol", dose:"5 mg IV q5 min (max 20-25 mg)", timing:"On scanner table", onset:"5-10 min", duration:"3-4 hrs", notes:"Supplement to oral pre-med. Monitor BP before each dose. Stop at SBP <100 or HR <50." },
    { name:"IV Esmolol", dose:"0.8 mg/kg IV bolus (repeat once if needed)", timing:"On scanner table", onset:"1-4 min", duration:"10-20 min", notes:"Rapid onset, short half-life. Useful when prolonged side effects are undesirable. Alternative to IV metoprolol." },
    { name:"Oral Ivabradine", dose:"7.5-15 mg PO (7.5 mg if on chronic beta-blocker)", timing:"1-2 hrs before scan", onset:"~60-120 min", duration:"Several hours", notes:"Use when beta-blockers contraindicated. ONLY effective in SINUS RHYTHM. More effective than metoprolol in patients on chronic beta-blockers." },
    { name:"IV Ivabradine", dose:"10-15 mg IV bolus", timing:"On scanner table", onset:"Rapid", duration:"Variable", notes:"For urgent HR control when beta-blockers are absolutely contraindicated. SINUS RHYTHM only." },
    { name:"Nitroglycerin (SL)", dose:"400-800 mcg sublingual (1-2 tabs or sprays)", timing:"Exactly 5 min before contrast acquisition", onset:"1-3 min", duration:"20-30 min", notes:"CONTRAINDICATED with PDE5 inhibitors. Check SBP before giving. Document dose and time." },
  ],
  hrTargets:[
    { rate:"<=60 bpm, regular", mode:"Prospective ECG-triggered axial", dose:"Lowest dose - up to 90% savings vs retrospective", note:"Default first-choice for most patients" },
    { rate:"<=60 bpm, dual-source, regular", mode:"High-pitch spiral acquisition", dose:"Ultra-low dose (<2 mSv possible)", note:"Best dose reduction; only one cardiac phase available" },
    { rate:"60-75 bpm, regular", mode:"Prospective axial with wider acquisition window", dose:"Moderate dose", note:"Padding allows reconstruction of multiple phases" },
    { rate:">70-75 bpm OR irregular", mode:"Retrospective ECG-gated + tube current modulation", dose:"Highest dose - ALWAYS add tube current modulation", note:"Use for arrhythmia, high HR, or functional assessment" },
  ],
  kvpGuide:[
    { weight:"< 60 kg / pediatric", bmi:"Any", kVp:"80 kVp", note:"Significant dose reduction; verify contrast-to-noise ratio is adequate" },
    { weight:"< 100 kg", bmi:"BMI < 30", kVp:"100 kVp (recommended)", note:"~30-50% dose reduction vs 120 kVp; image quality maintained with iterative reconstruction" },
    { weight:"< 100 kg", bmi:"BMI 30-35", kVp:"100-120 kVp", note:"Scanner and IR-algorithm dependent; assess CNR on scout" },
    { weight:"> 100 kg", bmi:"BMI > 35", kVp:"120 kVp", note:"Maintain CNR; increase tube current (mA) as needed" },
    { weight:"Very large", bmi:"BMI > 40", kVp:"120-140 kVp", note:"Image quality may still be limited despite maximum scanner output" },
  ],
  contraindications:{
    beta:["Active bronchospastic disease / asthma on beta-agonist (albuterol) inhalers","Severe bradycardia (HR <50 bpm) or SBP <100 mmHg","Decompensated heart failure","2nd or 3rd degree AV block (without pacemaker)","Known allergy to beta-adrenergic antagonists","Severe COPD dependent on beta-agonist bronchodilators"],
    nitro:["Recent PDE5 inhibitor use (sildenafil/Viagra, tadalafil/Cialis, vardenafil/Levitra)","Severe hypotension (SBP <90 mmHg)","Hypertrophic obstructive cardiomyopathy","Severe aortic stenosis","Significant preload-dependent hemodynamic conditions"],
    cta:["Known severe or anaphylactic contrast reaction (relative - can pre-medicate)","Pregnancy (relative - critically review indication and document)","Clinical instability: acute MI, decompensated HF, severe hypotension","Inability to comply with breath-hold commands","Significant renal impairment (per local institutional protocol)"],
  }
};

const domainColors = {
  "Medications & HR Control":{ bg:"bg-purple-100", text:"text-purple-800", border:"border-purple-300", dot:"bg-purple-500" },
  "Patient Screening & Contraindications":{ bg:"bg-blue-100", text:"text-blue-800", border:"border-blue-300", dot:"bg-blue-500" },
  "Acquisition & Radiation Dose":{ bg:"bg-green-100", text:"text-green-800", border:"border-green-300", dot:"bg-green-500" },
  "Patient Positioning & ECG":{ bg:"bg-orange-100", text:"text-orange-800", border:"border-orange-300", dot:"bg-orange-500" },
};

function DomainBadge({ domain }) {
  const c = domainColors[domain] || { bg:"bg-gray-100", text:"text-gray-800", border:"border-gray-300", dot:"bg-gray-500" };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${c.bg} ${c.text} border ${c.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`}/>
      {domain}
    </span>
  );
}

function QuizTab() {
  const [filter, setFilter] = useState("All");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState([]);
  const [showSummary, setShowSummary] = useState(false);
  const domains = ["All", ...Object.keys(domainColors)];
  const filtered = filter === "All" ? QUIZ_QUESTIONS : QUIZ_QUESTIONS.filter(q => q.domain === filter);
  const q = filtered[current];
  const handleSubmit = () => {
    if (selected === null) return;
    if (selected === q.answer) setScore(s => s + 1);
    setAnswered(a => [...a, { id:q.id, correct:selected===q.answer, selected }]);
    setSubmitted(true);
  };
  const handleNext = () => {
    if (current + 1 >= filtered.length) { setShowSummary(true); return; }
    setCurrent(c => c + 1); setSelected(null); setSubmitted(false);
  };
  const reset = () => { setCurrent(0); setSelected(null); setSubmitted(false); setScore(0); setAnswered([]); setShowSummary(false); };
  if (showSummary) return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-10 text-white text-center">
          <div className="text-6xl mb-3">{score/filtered.length>=0.8?"🎯":score/filtered.length>=0.6?"📚":"💪"}</div>
          <h2 className="text-3xl font-bold">{score} / {filtered.length}</h2>
          <p className="text-indigo-200 mt-1">{Math.round(score/filtered.length*100)}% correct</p>
          <p className="text-lg mt-2 font-medium">{score/filtered.length>=0.8?"Excellent performance!":score/filtered.length>=0.6?"Good - review missed items":"Keep studying - review all explanations"}</p>
        </div>
        <div className="p-6">
          <h3 className="font-bold text-gray-700 mb-3">Question Review</h3>
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {answered.map((a,i)=>{ const qq=filtered[i]; return (
              <div key={a.id} className={`flex items-start gap-3 p-3 rounded-lg text-sm ${a.correct?"bg-green-50":"bg-red-50"}`}>
                <span className="text-lg mt-0.5">{a.correct?"✅":"❌"}</span>
                <div><p className="font-medium text-gray-800">{qq.question.slice(0,70)}...</p>{!a.correct&&<p className="text-red-700 text-xs mt-0.5">Correct: {qq.options[qq.answer]}</p>}</div>
              </div>
            );})}
          </div>
          <button onClick={reset} className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition">Retake Quiz</button>
        </div>
      </div>
    </div>
  );
  if (!q) return <p className="text-center text-gray-500 py-12">No questions in this domain.</p>;
  return (
    <div className="max-w-2xl mx-auto py-6">
      <div className="flex flex-wrap gap-2 mb-6">
        {domains.map(d=>(
          <button key={d} onClick={()=>{setFilter(d);reset();}} className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${filter===d?"bg-indigo-600 text-white shadow":"bg-white text-gray-600 border border-gray-200 hover:border-indigo-300"}`}>{d}</button>
        ))}
      </div>
      <div className="mb-5">
        <div className="flex justify-between text-sm text-gray-500 mb-1"><span>Question {current+1} of {filtered.length}</span><span>Score: {score}</span></div>
        <div className="h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-indigo-500 rounded-full transition-all" style={{width:`${(current/filtered.length)*100}%`}}/></div>
      </div>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="px-6 pt-6 pb-4 border-b border-gray-100">
          <DomainBadge domain={q.domain}/>
          <p className="mt-3 text-lg font-semibold text-gray-900 leading-snug">{q.question}</p>
        </div>
        <div className="px-6 py-4 space-y-3">
          {q.options.map((opt,i)=>{
            let cls="border-2 border-gray-200 text-gray-700 hover:border-indigo-300 hover:bg-indigo-50";
            if(submitted){ if(i===q.answer) cls="border-2 border-green-500 bg-green-50 text-green-800"; else if(i===selected) cls="border-2 border-red-400 bg-red-50 text-red-700"; else cls="border-2 border-gray-100 text-gray-400 bg-gray-50"; } else if(selected===i) cls="border-2 border-indigo-500 bg-indigo-50 text-indigo-800";
            return <button key={i} onClick={()=>!submitted&&setSelected(i)} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition ${cls}`}><span className="font-bold mr-2">{["A","B","C","D"][i]}.</span>{opt}</button>;
          })}
        </div>
        {submitted&&<div className="mx-6 mb-4 p-4 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-900"><p className="font-bold mb-1">📖 Explanation</p><p>{q.explanation}</p></div>}
        <div className="px-6 pb-6">
          {!submitted?<button onClick={handleSubmit} disabled={selected===null} className="w-full py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition">Submit Answer</button>:<button onClick={handleNext} className="w-full py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition">{current+1>=filtered.length?"See Results":"Next Question →"}</button>}
        </div>
      </div>
    </div>
  );
}

function CasesTab() {
  const [caseIdx, setCaseIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const c = CASES[caseIdx];
  return (
    <div className="max-w-2xl mx-auto py-6">
      <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-1">
        {CASES.map((cs,i)=>(
          <button key={cs.id} onClick={()=>{setCaseIdx(i);setSelected(null);setSubmitted(false);}} className={`flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition ${caseIdx===i?"bg-indigo-600 text-white shadow":"bg-white text-gray-600 border border-gray-200 hover:border-indigo-300"}`}>Case {cs.id}</button>
        ))}
      </div>
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-slate-700 to-slate-900 px-6 py-5 text-white">
          <DomainBadge domain={c.domain}/>
          <h2 className="text-xl font-bold mt-2">{c.title}</h2>
        </div>
        <div className="px-6 pt-5 pb-4 bg-amber-50 border-b border-amber-100">
          <p className="text-xs font-bold text-amber-700 uppercase tracking-wide mb-2">Clinical Scenario</p>
          <p className="text-gray-800 text-sm leading-relaxed">{c.scenario}</p>
        </div>
        <div className="px-6 pt-4 pb-2">
          <p className="font-semibold text-gray-900 mb-3">{c.question}</p>
          <div className="space-y-3">
            {c.options.map((opt,i)=>{
              let cls="border-2 border-gray-200 text-gray-700 hover:border-indigo-300 hover:bg-indigo-50";
              if(submitted){ if(i===c.correct) cls="border-2 border-green-500 bg-green-50 text-green-800"; else if(i===selected) cls="border-2 border-red-400 bg-red-50 text-red-700"; else cls="border-2 border-gray-100 text-gray-400 bg-gray-50"; } else if(selected===i) cls="border-2 border-indigo-500 bg-indigo-50 text-indigo-800";
              return <button key={i} onClick={()=>!submitted&&setSelected(i)} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition ${cls}`}><span className="font-bold mr-2">{["A","B","C","D"][i]}.</span>{opt}</button>;
            })}
          </div>
        </div>
        {submitted&&(
          <div className="mx-6 mt-2 mb-2 space-y-3">
            <div className={`p-4 rounded-xl text-sm ${selected===c.correct?"bg-green-50 border border-green-200":"bg-red-50 border border-red-200"}`}>
              <p className="font-bold mb-1">{selected===c.correct?"✅ Correct!":"❌ Not quite."}</p>
              <p className={selected===c.correct?"text-green-800":"text-red-800"}>{c.explanation}</p>
            </div>
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-sm">
              <p className="font-bold text-yellow-800 mb-1">💡 Clinical Pearl</p>
              <p className="text-yellow-900">{c.pearl}</p>
            </div>
          </div>
        )}
        <div className="px-6 pb-6 pt-3 flex gap-3">
          {!submitted?<button onClick={()=>selected!==null&&setSubmitted(true)} disabled={selected===null} className="flex-1 py-3 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed transition">Submit Answer</button>:<>
            <button onClick={()=>{if(caseIdx>0){setCaseIdx(i=>i-1);setSelected(null);setSubmitted(false);}}} disabled={caseIdx===0} className="flex-1 py-3 rounded-xl font-semibold border-2 border-gray-200 text-gray-600 hover:border-indigo-300 disabled:opacity-30 transition">← Previous</button>
            <button onClick={()=>{if(caseIdx+1<CASES.length){setCaseIdx(i=>i+1);setSelected(null);setSubmitted(false);}}} disabled={caseIdx+1>=CASES.length} className="flex-1 py-3 rounded-xl font-semibold bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-30 transition">Next Case →</button>
          </>}
        </div>
      </div>
    </div>
  );
}

const phaseColors={
  blue:{ header:"bg-blue-600", light:"bg-blue-50", border:"border-blue-200", text:"text-blue-700" },
  purple:{ header:"bg-purple-600", light:"bg-purple-50", border:"border-purple-200", text:"text-purple-700" },
  green:{ header:"bg-green-600", light:"bg-green-50", border:"border-green-200", text:"text-green-700" },
  orange:{ header:"bg-orange-500", light:"bg-orange-50", border:"border-orange-200", text:"text-orange-700" }
};

function ChecklistTab() {
  const total = CHECKLIST_STEPS.flatMap(s=>s.items).length;
  const [checked, setChecked] = useState({});
  const [expanded, setExpanded] = useState({});
  const numChecked = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((numChecked/total)*100);
  return (
    <div className="max-w-2xl mx-auto py-6">
      <div className="bg-white rounded-2xl shadow p-5 mb-6">
        <div className="flex justify-between items-center mb-2">
          <h3 className="font-bold text-gray-800">Preparation Progress</h3>
          <span className="text-2xl font-bold text-indigo-600">{pct}%</span>
        </div>
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500" style={{width:`${pct}%`}}/></div>
        <div className="flex justify-between mt-2">
          <span className="text-sm text-gray-500">{numChecked} of {total} items complete</span>
          <button onClick={()=>{setChecked({});setExpanded({});}} className="text-sm text-red-500 hover:text-red-700 font-medium transition">Reset</button>
        </div>
      </div>
      <div className="space-y-4">
        {CHECKLIST_STEPS.map(phase=>{
          const c=phaseColors[phase.color];
          const phaseChecked=phase.items.filter((_,i)=>checked[`${phase.phase}-${i}`]).length;
          return (
            <div key={phase.phase} className={`rounded-2xl overflow-hidden shadow border ${c.border}`}>
              <div className={`${c.header} px-5 py-3 flex justify-between items-center text-white`}>
                <h3 className="font-bold text-base">{phase.phase}</h3>
                <span className="text-sm bg-white/20 px-2 py-0.5 rounded-full">{phaseChecked}/{phase.items.length}</span>
              </div>
              <div className={`${c.light} divide-y divide-white/60`}>
                {phase.items.map((item,i)=>{
                  const key=`${phase.phase}-${i}`;
                  return (
                    <div key={key} className={`transition-all ${checked[key]?"opacity-60":""}`}>
                      <div className="flex items-center gap-3 px-4 py-3">
                        <input type="checkbox" checked={!!checked[key]} onChange={()=>setChecked(ch=>({...ch,[key]:!ch[key]}))} className="w-5 h-5 rounded cursor-pointer flex-shrink-0"/>
                        <span className={`flex-1 text-sm font-semibold ${checked[key]?"line-through text-gray-400":"text-gray-800"}`}>{item.label}</span>
                        <button onClick={()=>setExpanded(e=>({...e,[key]:!e[key]}))} className={`text-xs px-2 py-1 rounded-lg border ${c.border} ${c.text} font-medium hover:opacity-80 transition`}>{expanded[key]?"Hide":"Details"}</button>
                      </div>
                      {expanded[key]&&(
                        <div className="px-12 pb-3 space-y-2">
                          <p className="text-sm text-gray-700">{item.detail}</p>
                          <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                            <span className="text-base mt-0.5">⚠️</span>
                            <p className="text-xs text-amber-800 font-medium">{item.warning}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ReferenceTab() {
  const [section, setSection] = useState("medications");
  const sections=[{id:"medications",label:"💊 Medications"},{id:"hr",label:"❤️ HR Targets"},{id:"kvp",label:"⚡ kVp Guide"},{id:"contra",label:"🚫 Contraindications"}];
  return (
    <div className="max-w-2xl mx-auto py-6">
      <div className="flex flex-wrap gap-2 mb-6">
        {sections.map(s=>(
          <button key={s.id} onClick={()=>setSection(s.id)} className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${section===s.id?"bg-indigo-600 text-white shadow":"bg-white text-gray-600 border border-gray-200 hover:border-indigo-300"}`}>{s.label}</button>
        ))}
      </div>
      {section==="medications"&&(
        <div className="space-y-3">
          <h3 className="font-bold text-gray-700 text-lg">Heart Rate & Vasodilator Medications</h3>
          {REFERENCE_DATA.medications.map(med=>(
            <div key={med.name} className="bg-white rounded-xl shadow p-4 border border-gray-100">
              <div className="flex justify-between items-start mb-2">
                <p className="font-bold text-gray-900">{med.name}</p>
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-semibold">Onset: {med.onset}</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm mb-2">
                <div><span className="text-gray-500">Dose: </span><span className="font-medium text-gray-800">{med.dose}</span></div>
                <div><span className="text-gray-500">Timing: </span><span className="font-medium text-gray-800">{med.timing}</span></div>
              </div>
              <p className="text-xs text-blue-700 bg-blue-50 rounded-lg px-3 py-2 border border-blue-100">📌 {med.notes}</p>
            </div>
          ))}
        </div>
      )}
      {section==="hr"&&(
        <div className="space-y-3">
          <h3 className="font-bold text-gray-700 text-lg">Acquisition Mode by Heart Rate</h3>
          {REFERENCE_DATA.hrTargets.map((row,i)=>(
            <div key={i} className={`bg-white rounded-xl shadow p-4 border-l-4 ${i===0?"border-green-500":i===1?"border-blue-500":i===2?"border-yellow-500":"border-red-500"}`}>
              <div className="flex items-center gap-2 mb-1">
                <span className={`text-lg font-bold ${i===0?"text-green-600":i===1?"text-blue-600":i===2?"text-yellow-600":"text-red-600"}`}>{row.rate}</span>
              </div>
              <p className="text-sm font-semibold text-gray-800">{row.mode}</p>
              <p className="text-xs text-gray-500 mt-0.5">{row.dose}</p>
              <p className="text-xs text-blue-700 bg-blue-50 rounded-lg px-3 py-1.5 border border-blue-100 mt-2">📌 {row.note}</p>
            </div>
          ))}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
            <p className="font-bold mb-1">⚠️ Key Rule</p>
            <p>ALWAYS apply ECG-based tube current modulation with retrospective ECG-gating. Failure to do so needlessly doubles radiation dose.</p>
          </div>
        </div>
      )}
      {section==="kvp"&&(
        <div className="space-y-3">
          <h3 className="font-bold text-gray-700 text-lg">Tube Potential Selection Guide</h3>
          {REFERENCE_DATA.kvpGuide.map((row,i)=>(
            <div key={i} className="bg-white rounded-xl shadow p-4 border border-gray-100">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xl font-black text-indigo-600">{row.kVp}</span>
                <div className="text-sm"><p className="font-semibold text-gray-800">{row.weight}</p><p className="text-gray-500">BMI: {row.bmi}</p></div>
              </div>
              <p className="text-xs text-blue-700 bg-blue-50 rounded-lg px-3 py-2 border border-blue-100">📌 {row.note}</p>
            </div>
          ))}
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-800">
            <p className="font-bold mb-1">Radiation Dose Reminder</p>
            <p>Dose increases approximately with the square of kVp change. 100 to 120 kVp is approximately +44% dose. Always use the lowest kVp that maintains diagnostic contrast-to-noise ratio.</p>
          </div>
        </div>
      )}
      {section==="contra"&&(
        <div className="space-y-4">
          <h3 className="font-bold text-gray-700 text-lg">Contraindication Quick Reference</h3>
          {[
            {title:"Beta-Blockers",color:"purple",items:REFERENCE_DATA.contraindications.beta},
            {title:"Nitroglycerin",color:"red",items:REFERENCE_DATA.contraindications.nitro},
            {title:"Coronary CTA (General)",color:"blue",items:REFERENCE_DATA.contraindications.cta},
          ].map(group=>(
            <div key={group.title} className="bg-white rounded-xl shadow overflow-hidden border border-gray-100">
              <div className={`px-4 py-3 font-bold text-white ${group.color==="purple"?"bg-purple-600":group.color==="red"?"bg-red-600":"bg-blue-600"}`}>🚫 {group.title} Contraindications</div>
              <ul className="divide-y divide-gray-50">
                {group.items.map((item,i)=>(
                  <li key={i} className="flex items-start gap-3 px-4 py-3 text-sm text-gray-700">
                    <span className="text-red-500 mt-0.5 flex-shrink-0">●</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("checklist");
  const tabs=[
    {id:"checklist",label:"Patient Prep Checklist",icon:"✅"},
    {id:"cases",label:"Case Trainer",icon:"🩺"},
    {id:"quiz",label:"Knowledge Quiz",icon:"🧠"},
    {id:"reference",label:"Quick Reference",icon:"📋"},
  ];
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-indigo-700 via-purple-700 to-indigo-800 text-white px-6 py-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-indigo-300 text-xs font-semibold uppercase tracking-widest mb-1">Coronary CTA Technologist Training</p>
          <h1 className="text-2xl font-extrabold leading-tight">Coronary CTA Training Suite</h1>
          <p className="text-indigo-200 text-sm mt-1">Based on SCCT 2016 Guidelines • University Hospitals Cleveland</p>
        </div>
      </div>
      <div className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4">
          <div className="flex overflow-x-auto">
            {tabs.map(tab=>(
              <button key={tab.id} onClick={()=>setActiveTab(tab.id)} className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-4 text-sm font-semibold border-b-2 transition ${activeTab===tab.id?"border-indigo-600 text-indigo-700":"border-transparent text-gray-500 hover:text-gray-800 hover:border-gray-300"}`}>
                <span>{tab.icon}</span>
                <span className="hidden sm:inline">{tab.label}</span>
                <span className="sm:hidden">{tab.label.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="px-4 pb-12">
        {activeTab==="checklist"&&<ChecklistTab/>}
        {activeTab==="cases"&&<CasesTab/>}
        {activeTab==="quiz"&&<QuizTab/>}
        {activeTab==="reference"&&<ReferenceTab/>}
      </div>
    </div>
  );
}
