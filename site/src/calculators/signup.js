// The email sign-up box under a calculator's result. The form posts straight to
// Brevo, which sends the confirm link (double opt-in), so the site needs no
// script, key or server of its own. Until SITE.signupFormAction holds the real
// Brevo form URL the box is left out of the built pages, so a placeholder can
// never reach the public site. SIGNUP_PREVIEW=1 draws it anyway, for review.

const BREVO_ACTION = /^https:\/\/[a-z0-9-]+\.sibforms\.com\/serve\/[^\s"'<>]+$/i;

export function signupBox(action, { preview = false } = {}) {
  if (!preview && !BREVO_ACTION.test(action)) return '';
  return `<section class="signup" aria-labelledby="signup-title">
<h2 id="signup-title">One useful coaching email a month</h2>
<p class="signup-lead">Practical snatch and clean and jerk coaching from Barforge. Free.</p>
<form method="post" action="${action}" target="_blank" rel="noopener">
<div class="signup-row">
<label class="calc-field">Email address<input type="email" name="EMAIL" autocomplete="email" required /></label>
<button type="submit" class="btn">Send my confirm link</button>
</div>
<label class="signup-consent"><input type="checkbox" name="consent" value="yes" required /><span>Yes, email me one coaching email a month from Barforge (Better Built Apps LLC). I am 16 or older.</span></label>
<input type="text" name="email_address_check" value="" class="signup-trap" tabindex="-1" autocomplete="off" aria-hidden="true" />
<input type="hidden" name="locale" value="en" />
</form>
<p class="signup-fine">Nothing arrives until you press the link we send you. Unsubscribe from any email with one click. Brevo stores your address and sends the email for us. We never sell it. <a href="/privacy/">Privacy policy</a></p>
</section>`;
}
