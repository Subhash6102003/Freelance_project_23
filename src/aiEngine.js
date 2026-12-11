/**
 * AI Strategy Engine:
 * Produces a structured, business-specific Content Game Plan from visitor inputs.
 * Uses OpenAI or Gemini when API keys are provided, and falls back to an
 * input-grounded strategy synthesizer for zero-config local/demo runs.
 */

const SYSTEM_PROMPT = `You are a senior content marketing strategist at a high-converting digital marketing agency.
Analyze the visitor's exact business, offer, industry/niche, target audience, current revenue, target revenue, and goals.
Return ONLY valid JSON matching this exact structure:
{
  "executiveSummary": "2-3 sentence strategic diagnosis referencing their exact business and revenue jump",
  "nicheAnalysis": "Specific breakdown of their market positioning and buyer psychology",
  "positioningOpportunities": ["3 concrete positioning angles tailored to their offer and audience"],
  "contentPillars": [
    { "name": "Pillar name", "purpose": "Why it converts their audience", "format": "Reels / Carousels / Threads / Long-form" }
  ],
  "topicIdeas": [
    { "hook": "Specific scroll-stopping hook for their niche", "angle": "What the post teaches", "cta": "Comment/DM trigger" }
  ],
  "recommendedPlatforms": [
    { "platform": "Platform name", "role": "Primary acquisition / nurture / authority", "cadence": "Weekly frequency" }
  ],
  "audienceAttraction": ["3 specific ways to capture and convert their target audience into DMs/leads"],
  "dosAndDonts": {
    "dos": ["3 specific actions for their revenue stage"],
    "donts": ["3 specific mistakes to avoid at their stage"]
  },
  "nextSteps": ["3 concrete 30-day execution steps + a natural bridge to partnering with the agency"]
}
Never use generic filler advice. Reference their actual product, niche, and audience throughout.`;

function buildUserPrompt(input) {
  return [
    `Business Name: ${input.businessName}`,
    input.websiteOrIg ? `Website / IG Handle: ${input.websiteOrIg}` : null,
    `Products / Services Offered: ${input.offer}`,
    `Industry / Niche: ${input.industry}`,
    `Target Audience: ${input.targetAudience}`,
    input.currentPlatforms ? `Current Platforms: ${input.currentPlatforms}` : null,
    input.biggestBottleneck ? `Biggest Bottleneck: ${input.biggestBottleneck}` : null,
    `Primary Content Marketing Goals: ${input.goals}`,
    `Current Revenue Position: ${input.currentRevenue}`,
    `Desired Growth Target: ${input.targetRevenue}`,
    `Contact Name: ${input.fullName}`
  ]
    .filter(Boolean)
    .join('\n');
}

function buildStageGuidance(currentRevenue, targetRevenue) {
  const highScale =
    currentRevenue.includes('500K') ||
    currentRevenue.includes('1M') ||
    targetRevenue.includes('1M');
  if (highScale) {
    return {
      cadence: '5–7 high-conviction pieces/week (batch-filmed 2 hrs/month)',
      focus: 'category authority, signature case studies, and automated DM-to-calendar triage',
      avoid: 'chasing viral trends that attract low-ticket audiences outside your buyer profile'
    };
  }
  return {
    cadence: '4–5 focused pieces/week using repeatable hook templates',
    focus: 'clear problem-aware hooks, proof-driven breakdowns, and direct DM conversation starters',
    avoid: 'over-producing cinema-grade videos before validating which hooks convert buyers'
  };
}

function synthesizeGroundedPlan(input) {
  const stage = buildStageGuidance(input.currentRevenue, input.targetRevenue);
  const biz = input.businessName;
  const offer = input.offer;
  const niche = input.industry;
  const audience = input.targetAudience;

  const bottleneckNote = input.biggestBottleneck
    ? ` By resolving your primary bottleneck (${input.biggestBottleneck.toLowerCase()}),`
    : '';

  return {
    executiveSummary: `${biz} is positioned to bridge from ${input.currentRevenue} to ${input.targetRevenue} by turning ${niche} expertise into a predictable organic acquisition engine.${bottleneckNote} Every piece of content should speak directly to ${audience} and route high-intent viewers toward ${offer}.`,
    nicheAnalysis: `In ${niche}, ${audience} are flooded with generic tips and skeptical of vague promises. ${biz} can stand out immediately by packaging real behind-the-scenes proof of how ${offer} solves their core bottleneck—focusing on ${stage.focus}.`,
    positioningOpportunities: [
      `Position ${biz} as the category specialist for ${audience} who want measurable outcomes from ${offer} without wasted guesswork.`,
      `Turn your real client workflows and delivery mechanisms into proprietary frameworks that competitors in ${niche} cannot copy.`,
      `Bridge content directly to your ${input.goals.toLowerCase()} objective with clear mid-funnel lead magnets and DM triggers.`
    ],
    contentPillars: [
      {
        name: `${niche} Myth-Busting & Contrarian Hooks`,
        purpose: `Disqualify outdated advice ${audience} keep hearing and establish ${biz} as the sharper authority.`,
        format: 'Short-form Reels (30–45s) with bold title hooks'
      },
      {
        name: `Mechanism & Proof Breakdowns`,
        purpose: `Show exactly how ${offer} works in practice so prospects pre-sell themselves before a call.`,
        format: 'Carousels & Screen-recorded walkthroughs'
      },
      {
        name: `Buyer-Intent Q&A & Lead Magnets`,
        purpose: `Capture high-intent ${audience} via comment-to-DM triggers tied to ${input.goals}.`,
        format: 'Talking-head Reels + Story polls'
      }
    ],
    topicIdeas: [
      {
        hook: `"Stop doing this in ${niche} if you want ${input.targetRevenue} results."`,
        angle: `Break down the #1 mistake ${audience} make before finding ${offer}, and what to do instead.`,
        cta: 'Comment "PLAN" for the checklist'
      },
      {
        hook: `"The exact 3-step system behind ${biz}'s results for ${audience}."`,
        angle: `Walk through how ${offer} removes friction and delivers faster wins.`,
        cta: 'DM "SCALE" to see if this fits your business'
      },
      {
        hook: `"Why most ${audience} stay stuck at ${input.currentRevenue} (and how to break past it)."`,
        angle: `Contrast amateur tactics with the repeatable system required to reach ${input.targetRevenue}.`,
        cta: 'Save this post + click bio link'
      }
    ],
    recommendedPlatforms: [
      {
        platform: 'Instagram (Reels + Stories + DMs)',
        role: 'Primary organic discovery & DM conversion engine',
        cadence: stage.cadence
      },
      {
        platform: 'LinkedIn / YouTube Shorts (Repurposed)',
        role: 'Secondary B2B authority & search-intent capture',
        cadence: '3× weekly cross-post from top-performing IG Reels'
      }
    ],
    audienceAttraction: [
      `Install a comment-to-DM keyword trigger (e.g., "GUIDE") on ${niche}-specific Reels to turn passive viewers into active conversations.`,
      `Use 3-second visual title hooks that explicitly call out ${audience} so the algorithm trains on your exact buyer profile.`,
      `Pin 3 high-converting posts to your profile: (1) Who ${biz} helps, (2) How ${offer} works, (3) Proof / Case Study.`
    ],
    dosAndDonts: {
      dos: [
        `Test 2–3 hook variations per core topic before scaling production for ${biz}.`,
        `Tie every weekly content batch to one clear conversion path (${offer}).`,
        `Track DM conversations and qualified calls per 1,000 views—not vanity likes.`
      ],
      donts: [
        `Avoid ${stage.avoid}.`,
        `Do not post educational tips without a clear next step for ${audience}.`,
        `Do not copy formats from unrelated consumer niches that attract non-buyers.`
      ]
    },
    nextSteps: [
      `Days 1–7: Audit your profile bio, pinned posts, and map 12 core ${niche} buyer questions for ${audience}.`,
      `Days 8–21: Film and publish your first batch of 6–8 Reels using the 3 pillars above and a single DM/lead-magnet keyword.`,
      `Days 22–30: Review top-converting hooks with our agency team to build a done-for-you acquisition system scaled toward ${input.targetRevenue}.`
    ]
  };
}

async function callOpenAI(input) {
  const apiKey = process.env.OPENAI_API_KEY;
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      response_format: { type: 'json_object' },
      temperature: 0.7,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: buildUserPrompt(input) }
      ]
    })
  });
  if (!res.ok) {
    throw new Error(`OpenAI error: ${res.status}`);
  }
  const data = await res.json();
  const content = data.choices?.[0]?.message?.content;
  return { plan: JSON.parse(content), provider: `openai:${model}` };
}

async function callGemini(input) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [{ text: `${SYSTEM_PROMPT}\n\n${buildUserPrompt(input)}` }]
        }
      ],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.7
      }
    })
  });
  if (!res.ok) {
    throw new Error(`Gemini error: ${res.status}`);
  }
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  return { plan: JSON.parse(text), provider: `gemini:${model}` };
}

async function generateContentGamePlan(input) {
  if (process.env.OPENAI_API_KEY) {
    try {
      return await callOpenAI(input);
    } catch (err) {
      console.warn('OpenAI failed, falling back to grounded synthesizer:', err.message);
    }
  }
  if (process.env.GEMINI_API_KEY) {
    try {
      return await callGemini(input);
    } catch (err) {
      console.warn('Gemini failed, falling back to grounded synthesizer:', err.message);
    }
  }
  return {
    plan: synthesizeGroundedPlan(input),
    provider: 'synthesizer:grounded-v1'
  };
}

module.exports = { generateContentGamePlan };
