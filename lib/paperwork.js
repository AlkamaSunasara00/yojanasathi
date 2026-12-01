// Preparation tips explain what to check, without imposing a universal document validity period.
const tips = {
  "Aadhaar Card": ["Check the applicant’s name and date of birth against the application. Check whose ID the form requests if applying for a child.", "અરજી અને આધારમાં નામ તથા જન્મતારીખ મેળવો. બાળક માટે ફોર્મ કોની ઓળખ માગે છે તે જુઓ."],
  "Income Certificate": ["Check the financial year, issuing authority and whether the scheme asks for household or individual income.", "નાણાકીય વર્ષ, આપનાર અધિકારી અને પરિવારની કે વ્યક્તિગત આવક માગી છે તે તપાસો."],
  "Marksheet": ["Confirm the qualifying class or examination and whether marks or percentile are requested.", "કયું ધોરણ કે પરીક્ષા લાગુ પડે છે અને ગુણ કે પર્સેન્ટાઇલ જોઈએ છે તે તપાસો."],
  "Bank Passbook": ["Check the required account holder, account number and current IFSC. For a minor, check the instructions for the guardian’s account.", "ખાતાધારક, ખાતા નંબર અને હાલનો IFSC તપાસો. સગીર માટે વાલીના ખાતાની સૂચના જુઓ."],
  "Birth Certificate": ["Match the child’s name, date of birth and parent details with the application.", "અરજી સાથે બાળકનું નામ, જન્મતારીખ અને માતા-પિતાની વિગતો મેળવો."],
  "Land Record (7/12)": ["Check the survey number, holder and village. Ask which record is accepted for a tenant or joint holding.", "સર્વે નંબર, ધારક અને ગામ તપાસો. ભાડૂત કે સંયુક્ત ધારક માટે સ્વીકાર્ય રેકોર્ડ જાણો."],
  "School ID / Bonafide Certificate": ["Ask the school whether the current year’s signed certificate is required.", "ચાલુ વર્ષનું સહીવાળું પ્રમાણપત્ર જરૂરી છે કે નહીં તે શાળામાં પૂછો."],
  "Project report": ["Describe the business activity, estimated cost, proposed financing and expected income in the format requested by the lender.", "ધિરાણકર્તાના નમૂના પ્રમાણે ધંધો, અંદાજિત ખર્ચ, નાણાંની વ્યવસ્થા અને અપેક્ષિત આવક દર્શાવો."],
  "Caste Certificate": ["Check that the named applicant and category match the scholarship and confirm the issuing authority.", "વિદ્યાર્થીનું નામ અને વર્ગ યોજના સાથે મેળવો તથા આપનાર અધિકારી તપાસો."],
  "Passport-size Photo": ["Check the portal or form for the requested dimensions and file size before printing or uploading.", "ફોટો છપાવતાં કે અપલોડ કરતાં પહેલાં જરૂરી માપ અને ફાઇલ સાઇઝ તપાસો."],
  "Mobile Number linked to Aadhaar": ["Keep the linked phone accessible for verification. Enter one-time codes only on the official service.", "ચકાસણી માટે જોડાયેલ ફોન પાસે રાખો. OTP માત્ર સત્તાવાર સેવામાં દાખલ કરો."],
};
export function paperTip(document, gu) {
  return tips[document === "Aadhaar" ? "Aadhaar Card" : document]?.[gu ? 1 : 0];
}
