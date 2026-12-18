import { getBannerCode, getQuote } from '@/lib/pricing';

export const dynamic = 'force-dynamic';

const HEADERS = { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=60' };

const usd = (cents) => (cents / 100).toFixed(2);

export async function GET() {
  try {
    const promo = await getBannerCode();

    // 1) A promo code the admin chose to highlight wins over the site-wide offer
    if (promo) {
      // A students-only code is shown to everyone as an offer (price and title), but its code text is never sent.
      const student = Boolean(promo.studentOnly);
      const [inr, dollar] = await Promise.all([
        getQuote({ code: promo.code, currency: 'INR', showcase: student }),
        getQuote({ code: promo.code, currency: 'USD', showcase: student }),
      ]);
      const inrOk = inr.source === 'code';
      const usdOk = dollar.source === 'code';
      if (inrOk || usdOk) {
        const endsAt = promo.expiresAt ? new Date(promo.expiresAt).toISOString() : null;
        const body = {
          active: true,
          kind: student ? 'student' : 'code',
          key: student
            ? ['student', promo.id, promo.type, promo.value, promo.bannerTitle, endsAt].join('|')
            : ['code', promo.code, promo.type, promo.value, promo.bannerTitle, endsAt].join('|'),
          name: promo.bannerTitle || (student ? 'Student offer' : ''),
          label: inr.dealLabel || dollar.dealLabel,
          type: promo.type,
          dealLabel: inr.dealLabel || dollar.dealLabel,
          bonusDays: inrOk ? inr.bonusDays : dollar.bonusDays,
          // null when the code does not work for that currency
          listInr: inrOk ? Math.round(inr.listPaise / 100) : null,
          finalInr: inrOk ? Math.round(inr.finalPaise / 100) : null,
          listUsd: usdOk ? usd(dollar.listPaise) : null,
          finalUsd: usdOk ? usd(dollar.finalPaise) : null,
          periodLabel: inr.months === 1 ? '1 month' : `${inr.months} months`,
          endsAt,
        };
        if (!student) body.code = promo.code;
        return Response.json(body, { headers: HEADERS });
      }
    }

    // 2) Otherwise the normal site-wide offer
    const [inr, dollar] = await Promise.all([getQuote({ currency: 'INR' }), getQuote({ currency: 'USD' })]);

    if (inr.source !== 'offer') return Response.json({ active: false }, { headers: HEADERS });

    const s = inr.settings;
    const endsAt = s.offerEndsAt ? new Date(s.offerEndsAt).toISOString() : null;

    return Response.json(
      {
        active: true,
        kind: 'offer',
        key: [s.offerType, s.offerValue, s.offerName, s.offerLabel, endsAt].join('|'),
        name: s.offerName || '',
        label: s.offerLabel || inr.dealLabel,
        type: s.offerType,
        dealLabel: inr.dealLabel,
        bonusDays: inr.bonusDays,
        listInr: Math.round(inr.listPaise / 100),
        finalInr: Math.round(inr.finalPaise / 100),
        // "Flat ₹ off" offers do not apply to USD payments, so there is no dollar price for them
        listUsd: dollar.source === 'offer' ? usd(dollar.listPaise) : null,
        finalUsd: dollar.source === 'offer' ? usd(dollar.finalPaise) : null,
        periodLabel: inr.months === 1 ? '1 month' : `${inr.months} months`,
        endsAt,
      },
      { headers: HEADERS },
    );
  } catch (err) {
    console.error('[api/offer]', err);
    return Response.json({ active: false }, { headers: { 'Cache-Control': 'no-store' } });
  }
}