/* AI Customer Support Engine */
const CAT = {
  COMPLAINT: 'Complaint',
  REFUND: 'Refund/Return',
  SALES: 'Sales Inquiry',
  DELIVERY: 'Delivery Question',
  ACCOUNT: 'Account/Technical Issue',
  GENERAL: 'General Query',
  SPAM: 'Spam'
};
const SENT = { POSITIVE: 'Positive', NEUTRAL: 'Neutral', NEGATIVE: 'Negative' };

const Rules = {
  [CAT.COMPLAINT]: {
    words: ['angry','frustrated','terrible','worst','hate','broken','damaged','unacceptable','ridiculous','awful','disappointed','complaint','complain','bad service','poor','horrible','disgusting','mad','furious','outrage','not happy','very unhappy','extremely dissatisfied','never again','nightmare','disaster','pathetic','useless','garbage','trash','scam','fraud'],
    re: [
      /(this is|that's) (unacceptable|ridiculous|outrageous)/i,
      /(very|extremely|so) (angry|frustrated|disappointed|unhappy)/i,
      /(worst|terrible|awful|horrible) (experience|service|product|company)/i,
      /(not|never) (buying|ordering|using) again/i
    ],
    w: 1.2
  },
  [CAT.REFUND]: {
    words: ['return','refund','money back','send back','exchange','not fit','wrong size','defective','cancel order','reverse payment','get my money','send it back','returning','return policy','full refund','partial refund','exchange for','swap','different size',"doesn't fit",'too small','too big'],
    re: [
      /(would like to|want to|can i|how do i) (return|refund|exchange)/i,
      /(get|receive|want) (a |my )?(refund|money back)/i,
      /(item|product) (doesn't|does not|didn't|did not) fit/i
    ],
    w: 1.2
  },
  [CAT.SALES]: {
    words: ['price','cost','discount','offer','available','stock','warranty','specifications','features','buy','purchase','interested in','do you have','how much','what is the price','compare','cheaper','deal','promotion','sale','student discount','coupon','promo code','in stock','out of stock','pre-order','new arrival','best seller','recommend','suggestion'],
    re: [
      /(do you|can i|is it) (have|get|buy|purchase|order)/i,
      /how much (is|does|would|could)/i,
      /(what|where|when) (is|are|can) (the|a)? (price|cost|discount|deal)/i
    ],
    w: 1.0
  },
  [CAT.DELIVERY]: {
    words: ['where is','tracking','shipment','shipping','delivered','delivery','package','parcel','arrive','received','shipping time','when will','status','courier','post','lost package','not arrived','delayed','shipping address','delivery time','expected delivery','out for delivery','shipping cost','express shipping','standard shipping'],
    re: [
      /(where|what happened to) (my|the) (order|package|parcel|delivery)/i,
      /(when|how long) (will|does|is|would) (it|my|the) (arrive|deliver|ship|come)/i,
      /(hasn't|has not|didn't|did not) (arrive|come|deliver|receive)/i,
      /tracking (not|hasn't) update/i
    ],
    w: 1.1
  },
  [CAT.ACCOUNT]: {
    words: ['login','password','account','sign in','error','bug','not working','broken feature','technical','glitch','crash',"can't access",'forgot','reset','verify','authentication','app not working','website down',"can't log in",'unable to access','account locked','suspended','hack','security','two factor','2fa','verification','email not received'],
    re: [
      /(can't|cannot|unable to) (log|sign|access|open|use)/i,
      /(password|login|account|verification) (issue|problem|error|not working|failed)/i,
      /(app|website|site|page) (is|seems|keeps|won't) (down|broken|crashing|loading)/i
    ],
    w: 1.1
  },
  [CAT.SPAM]: {
    words: ['free','win','winner','click here','limited time','act now','urgent','congratulations','prize','lottery','million','cash prize','100% free','no cost','subscribe now','buy now','order now','call now','click below','claim now','act immediately',"don't miss",'exclusive offer','you won','selected','lucky winner','free gift','zero cost','risk free'],
    re: [
      /!!!+/,
      /\b(win|won|winner)\b.*\b(now|today|immediately|free)\b/i,
      /\b(free|claim|click)\b.*\b(here|now|today)\b/i,
      /\b(congratulations|congrats)\b.*\b(won|selected|winner|prize)\b/i,
      /\b(limited time|act now|urgent|hurry)\b/i,
      /\$\d+,?\d*\s*(million|cash|prize|reward)/i
    ],
    w: 2.5
  },
  [CAT.GENERAL]: {
    words: ['question','help','how do i','what is','when is','where is','can you','could you','information','details about','support','assistance','guide','tutorial','faq','contact','reach you','business hours','location','store hours','phone number','email address','customer service','general question','just wondering','curious about','would like to know'],
    re: [
      /(what|when|where|how|who|why|can|could) (is|are|do|does|did|can|could|would|will)/i,
      /(just|simply) (wondering|asking|checking|confirming)/i
    ],
    w: 0.6
  }
};

const Lexicon = {
  pos: ['love','excellent','amazing','great','good','happy','satisfied','perfect','awesome','fantastic','wonderful','best','thank','thanks','appreciate','pleased','glad','helpful','quick','fast','easy','smooth','recommend','brilliant','outstanding','superb','nice','friendly','polite','efficient','beautiful','high quality','well done','impressed','delighted','grateful','5 star','five star','love it','highly recommend','beyond expectations'],
  neg: ['hate','terrible','awful','worst','bad','angry','frustrated','disappointed','unacceptable','ridiculous','horrible','disgusting','mad','furious','outrage','broken','damaged','late','slow','rude','useless','waste','regret','never again','cancel','complaint','complain','poor','nightmare','disaster','fail','pathetic','disgusting','unprofessional','incompetent','liar','scam','fraud','cheat','rip off','overcharged','missing','wrong item','not working','defective','trash','garbage','hell','stupid','annoying'],
  intens: ['very','extremely','incredibly','absolutely','totally','completely','really','so','too','quite','pretty','highly','deeply','utterly','definitely','especially','particularly','remarkably','exceptionally'],
  negation: ['not','no','never','none','nobody','nothing','neither','nowhere','hardly','barely','scarcely',"doesn't","don't","didn't","wasn't","weren't","isn't","aren't","can't","couldn't","won't","wouldn't","shouldn't","hasn't","haven't","hadn't",'without','lacking','fail']
};

const Replies = {
  [CAT.COMPLAINT]: {
    [SENT.NEGATIVE]: "We sincerely apologize for this frustrating experience. We completely understand your concerns and are treating this as a top priority. A senior support specialist has been assigned to your case and will contact you within the next 2 hours with a resolution plan. Thank you for your patience as we work to make this right.",
    [SENT.NEUTRAL]: "Thank you for bringing this matter to our attention. We take all customer feedback seriously and will investigate this issue thoroughly. Our team will follow up with you within 24 hours with a detailed response and proposed solution.",
    [SENT.POSITIVE]: "Thank you for your patience and understanding as we work to resolve this issue. We truly appreciate your constructive approach and are committed to turning this experience around for you. Our team will update you shortly."
  },
  [CAT.REFUND]: {
    [SENT.NEGATIVE]: "We apologize that our product did not meet your expectations. Your satisfaction is important to us. We have immediately approved your return request — a prepaid return label has been sent to your email, and your full refund will be processed within 3-5 business days of receiving the item.",
    [SENT.NEUTRAL]: "We have received your return request and are here to help. Please follow the return instructions sent to your email. Once we receive the item at our warehouse, your refund or exchange will be processed within 2 business days.",
    [SENT.POSITIVE]: "Thank you for shopping with us. We're sorry this particular item didn't work out for you. Your return has been hassle-free approved, and we've sent a prepaid shipping label to make the process as easy as possible. We look forward to serving you again!"
  },
  [CAT.SALES]: {
    [SENT.NEGATIVE]: "Thank you for your interest in our products. We'd be happy to provide you with all the details you need. One of our product specialists will reach out to you shortly with pricing, availability, and current promotional offers tailored to your needs.",
    [SENT.NEUTRAL]: "Thank you for your inquiry! We'd love to help you find the perfect product. Here are the details you requested: [Product details]. If you have any other questions or need a personalized recommendation, feel free to ask.",
    [SENT.POSITIVE]: "Thank you for your interest — we're excited to help you! Yes, we have the item in stock and it's currently available with a special discount. I've attached the product details and pricing. Let me know if you'd like me to reserve one for you!"
  },
  [CAT.DELIVERY]: {
    [SENT.NEGATIVE]: "We sincerely apologize for the delay and any inconvenience caused. I've just checked your tracking details and will provide you with a real-time update. If your package is delayed beyond the promised date, we will issue a shipping refund. Here is your current status: [Tracking Link]",
    [SENT.NEUTRAL]: "Thank you for reaching out about your delivery. Let me check the current status of your shipment right away. Your tracking information shows: [Status]. I'll monitor this closely and notify you of any updates.",
    [SENT.POSITIVE]: "Great news! Your package is on its way and should arrive very soon. Based on the latest tracking update, it's currently [Location/Status]. Thank you for your enthusiasm — we hope you love it when it arrives!"
  },
  [CAT.ACCOUNT]: {
    [SENT.NEGATIVE]: "We understand how frustrating technical issues can be, and we sincerely apologize for the inconvenience. Our technical team has been alerted and is investigating this immediately. In the meantime, here are some quick troubleshooting steps: [Steps]. If the issue persists, we'll escalate this for urgent resolution.",
    [SENT.NEUTRAL]: "Thank you for reporting this technical issue. To help resolve this quickly, please try the following steps: [Troubleshooting steps]. If the problem continues, please reply with a screenshot and our tech team will assist you within 1 hour.",
    [SENT.POSITIVE]: "Thank you for your patience while we sort this out! We appreciate your understanding. I've reset your account settings from our side — please try logging in again. If you need any further assistance, we're here to help 24/7."
  },
  [CAT.GENERAL]: {
    [SENT.NEGATIVE]: "Thank you for contacting us. We understand you may have some concerns, and we're here to provide clarity. Our customer service team will review your question and respond with a detailed answer within 12 hours.",
    [SENT.NEUTRAL]: "Thank you for reaching out! We have received your question and will get back to you with a comprehensive answer shortly. In the meantime, you may find helpful information in our FAQ section.",
    [SENT.POSITIVE]: "Thank you for your message! We're delighted to assist you. Here's the information you requested: [Answer]. If there's anything else we can help with, please don't hesitate to ask. Have a wonderful day!"
  },
  [CAT.SPAM]: {
    [SENT.NEGATIVE]: "This message has been automatically flagged as potential spam by our AI security system and has been moved to our review queue. No further action is required from you. If this was sent in error, please contact us through our official support channels.",
    [SENT.NEUTRAL]: "Our system has detected that this message may be unsolicited. It has been logged for review. If you believe this was flagged incorrectly, please verify your identity by contacting support@company.com from your registered email address.",
    [SENT.POSITIVE]: "This message has been identified as promotional/spam content by our automated filtering system. It will not receive a standard reply. If you are a legitimate customer with a genuine inquiry, please rephrase your message or contact us through official channels."
  }
};

/* Engine */
function tok(t) { return t.toLowerCase().replace(/[^a-z0-9\s']/g, ' ').split(/\s+/).filter(x => x); }

function classify(txt) {
  const tokens = tok(txt);
  const scores = {};
  Object.keys(Rules).forEach(k => scores[k] = 0);
  for (const [cat, rules] of Object.entries(Rules)) {
    let m = 0;
    for (const kw of rules.words) {
      const kwt = tok(kw);
      if (kwt.length === 1) { if (tokens.includes(kwt[0])) m += rules.w; }
      else if (txt.toLowerCase().includes(kwt.join(' '))) m += rules.w * 1.5;
    }
    if (rules.re) {
      for (const p of rules.re) { if (p.test(txt)) m += rules.w * 2; }
    }
    scores[cat] = m;
  }
  let best = CAT.GENERAL, bestS = scores[CAT.GENERAL];
  for (const [c, s] of Object.entries(scores)) { if (s > bestS) { bestS = s; best = c; } }
  if (bestS < 0.5) best = CAT.GENERAL;
  const tot = Object.values(scores).reduce((a, b) => a + b, 0);
  const conf = tot > 0 ? Math.min((bestS / tot) * 100, 99) : 33;
  return { cat: best, conf: conf.toFixed(1) };
}

function sentiment(txt) {
  const tokens = tok(txt);
  let pos = 0, neg = 0;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i], p = tokens[i - 1] || '', pp = tokens[i - 2] || '';
    const negated = Lexicon.negation.includes(p) || Lexicon.negation.includes(pp);
    const intense = Lexicon.intens.includes(p) || Lexicon.intens.includes(pp);
    let mult = 1; if (intense) mult = 1.5;
    if (Lexicon.pos.includes(t)) { if (negated) neg += 1 * mult; else pos += 1 * mult; }
    if (Lexicon.neg.includes(t)) { if (negated) pos += 0.5 * mult; else neg += 1 * mult; }
  }
  const exc = (txt.match(/!/g) || []).length;
  if (exc > 2) { pos > neg ? pos *= 1.2 : neg > pos ? neg *= 1.2 : null; }
  const caps = txt.match(/\b[A-Z]{3,}\b/g) || [];
  if (caps.length > 0) { pos > neg ? pos *= 1.15 : neg > pos ? neg *= 1.15 : null; }
  const tot = pos + neg;
  let sent, conf;
  if (tot === 0) { sent = SENT.NEUTRAL; conf = 50; }
  else {
    const pr = pos / tot, nr = neg / tot;
    if (pr > 0.6) { sent = SENT.POSITIVE; conf = pr * 100; }
    else if (nr > 0.6) { sent = SENT.NEGATIVE; conf = nr * 100; }
    else { sent = SENT.NEUTRAL; conf = (1 - Math.abs(pr - nr)) * 100; }
  }
  return { sent, conf: Math.min(conf, 99).toFixed(1) };
}

function reply(cat, sent) {
  const c = Replies[cat] || Replies[CAT.GENERAL];
  return c[sent] || c[SENT.NEUTRAL] || Replies[CAT.GENERAL][SENT.NEUTRAL];
}

/* UI */
const $ = id => document.getElementById(id);
let processed = 0, totalTime = 0;

const catClass = c => ({
  [CAT.COMPLAINT]: 'pill-complaint', [CAT.REFUND]: 'pill-refund', [CAT.SALES]: 'pill-sales',
  [CAT.DELIVERY]: 'pill-delivery', [CAT.ACCOUNT]: 'pill-account', [CAT.GENERAL]: 'pill-general', [CAT.SPAM]: 'pill-spam'
})[c] || 'pill-general';

const sentClass = s => ({
  [SENT.POSITIVE]: 'pill-positive', [SENT.NEUTRAL]: 'pill-neutral', [SENT.NEGATIVE]: 'pill-negative'
})[s] || 'pill-neutral';

const tagCat = c => ({
  [CAT.COMPLAINT]: 'tag-cat-complaint', [CAT.REFUND]: 'tag-cat-refund', [CAT.SALES]: 'tag-cat-sales',
  [CAT.DELIVERY]: 'tag-cat-delivery', [CAT.ACCOUNT]: 'tag-cat-account', [CAT.GENERAL]: 'tag-cat-general', [CAT.SPAM]: 'tag-cat-spam'
})[c] || 'tag-cat-general';

const tagSent = s => ({
  [SENT.POSITIVE]: 'tag-sent-positive', [SENT.NEUTRAL]: 'tag-sent-neutral', [SENT.NEGATIVE]: 'tag-sent-negative'
})[s] || 'tag-sent-neutral';

function setStep(n) {
  for (let i = 1; i <= 4; i++) $('step' + i).classList.toggle('active', i === n);
}

function showOut() {
  $('outputCol').style.opacity = '1';
  $('outputCol').style.transform = 'translateY(0)';
  $('outputCol').style.pointerEvents = 'auto';
}
function hideOut() {
  $('outputCol').style.opacity = '0';
  $('outputCol').style.transform = 'translateY(20px)';
  $('outputCol').style.pointerEvents = 'none';
}

function runAnalysis() {
  const txt = $('msgInput').value.trim();
  if (!txt) { alert('Please enter a customer message first.'); return; }
  $('overlay').classList.add('active');
  setStep(1);
  const t0 = performance.now();

  let stepIdx = 0;
  const stepList = [1, 2, 3, 4];
  const interval = setInterval(() => {
    if (stepIdx < stepList.length) setStep(stepList[stepIdx++]);
  }, 450);

  setTimeout(() => {
    clearInterval(interval);
    const c = classify(txt);
    const s = sentiment(txt);
    const r = reply(c.cat, s.sent);
    const ms = Math.round(performance.now() - t0);
    totalTime += ms; processed++;
    $('procCount').textContent = processed;
    $('avgTime').textContent = Math.round(totalTime / processed) + 'ms';

    $('catText').textContent = c.cat;
    $('catConf').textContent = c.conf + '%';
    $('catPill').className = 'result-pill ' + catClass(c.cat);
    $('catBar').style.width = c.conf + '%';

    $('sentText').textContent = s.sent;
    $('sentConf').textContent = s.conf + '%';
    $('sentPill').className = 'result-pill ' + sentClass(s.sent);
    $('sentBar').style.width = s.conf + '%';

    $('typingDots').classList.remove('hidden');
    $('replyText').textContent = '';
    $('replyBubble').classList.remove('show');
    $('replyMeta').textContent = '';
    $('processTime').textContent = ms + 'ms';

    $('overlay').classList.remove('active');
    showOut();

    setTimeout(() => {
      $('typingDots').classList.add('hidden');
      $('replyText').textContent = r;
      $('replyBubble').classList.add('show');
      $('replyMeta').innerHTML = '<span>Category: ' + c.cat + '</span><span>Sentiment: ' + s.sent + '</span><span>Avg Confidence: ' + Math.round((parseFloat(c.conf) + parseFloat(s.conf)) / 2) + '%</span>';
    }, 600);

    $('historyCard').style.display = 'block';
    const tr = document.createElement('tr');
    tr.innerHTML = '<td title="' + txt.replace(/"/g, '&quot;') + '">' + txt + '</td>' +
      '<td><span class="tag ' + tagCat(c.cat) + '">' + c.cat + '</span></td>' +
      '<td><span class="tag ' + tagSent(s.sent) + '">' + s.sent + '</span></td>' +
      '<td>' + ms + 'ms</td>';
    $('historyBody').insertBefore(tr, $('historyBody').firstChild);
  }, 2200);
}

/* Events */
$('btnProcess').addEventListener('click', runAnalysis);
$('btnClear').addEventListener('click', () => { $('msgInput').value = ''; hideOut(); });
$('btnClearHistory').addEventListener('click', () => { $('historyBody').innerHTML = ''; $('historyCard').style.display = 'none'; processed = 0; totalTime = 0; $('procCount').textContent = '0'; $('avgTime').textContent = '0ms'; });
$('msgInput').addEventListener('keydown', e => { if (e.ctrlKey && e.key === 'Enter') runAnalysis(); });

document.querySelectorAll('.sample').forEach(btn => {
  btn.addEventListener('click', () => {
    $('msgInput').value = btn.dataset.msg;
    $('msgInput').focus();
    setTimeout(runAnalysis, 200);
  });
});

window.addEventListener('DOMContentLoaded', () => {
  console.log('AI Support Engine ready. Click any sample to run.');
});
