import { useState } from "react";

const modalities = [
  { id: "plr", label: "Past Life Regression (PLR)" },
  { id: "womb", label: "Womb Regression" },
  { id: "age", label: "Age Regression & Inner Child Healing" },
] as const;

export default function RegressionModalities() {
  const [active, setActive] = useState<"plr" | "womb" | "age" | null>(null);
  return (
    <section className="ssf-regression-modalities" aria-labelledby="ssf-regression-heading">
      <style>{`
        .ssf-regression-modalities { max-width: 1200px; margin: 28px auto 0; padding: 32px 24px; background: #f8f6ef; border: 1px solid #d6c8a6; border-radius: 18px; color: #35463b; box-sizing: border-box; }
        .ssf-regression-modalities h2 { text-align: center; color: #164632; margin: 0 0 24px; font-size: clamp(24px, 3vw, 34px); }
        .ssf-regression-tabs { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 12px; margin-bottom: 0; }
        .ssf-regression-tabs button { font: inherit; font-weight: 600; cursor: pointer; padding: 18px 12px; min-height: 60px; border: 1px solid #b8a477; border-radius: 10px; background: white; color: #164632; }
        .ssf-regression-tabs button[aria-expanded="true"] { background: #164632; color: white; }
        .ssf-regression-tabs button:focus-visible { outline: 3px solid #967637; outline-offset: 3px; }
        .ssf-regression-panel[hidden] { display: none; }
        .ssf-regression-panel { margin-top: 20px; background: white; border: 1px solid #d6c8a6; border-radius: 12px; padding: clamp(18px,4vw,36px); line-height: 1.75; overflow-wrap: anywhere; }
        .ssf-regression-panel h3 { color: #164632; font-size: clamp(22px,3vw,30px); margin: 0 0 8px; }
        .ssf-regression-panel h4 { color: #164632; font-size: 20px; margin: 24px 0 8px; }
        .ssf-regression-panel p { margin: 0 0 16px; color: #35463b; }
        .ssf-regression-panel .ssf-regression-tagline { color: #806326; font-style: italic; }
        .ssf-regression-panel ul { padding-left: 24px; margin: 8px 0 20px; }
        .ssf-regression-panel .ssf-regression-focus { background: #eaf0e6; padding: 16px; border-radius: 8px; margin: 20px 0; }
        @media(max-width:600px) { .ssf-regression-modalities { margin: 20px 12px 0; padding: 18px 12px; } .ssf-regression-tabs { grid-template-columns: 1fr; gap: 8px; } .ssf-regression-tabs button { min-height: 48px; padding: 12px; } }
      `}</style>
      <h2 id="ssf-regression-heading">Explore Our Regression Modalities</h2>
      <div className="ssf-regression-tabs" role="group" aria-label="Regression modalities">
        {modalities.map(item => <button key={item.id} type="button" aria-expanded={active === item.id} aria-controls="ssf-regression-panel" onClick={() => setActive(previous => previous === item.id ? null : item.id)}>{item.label} <span aria-hidden="true">{active === item.id ? "−" : "+"}</span></button>)}
      </div>
      <div className="ssf-regression-panel" id="ssf-regression-panel" hidden={active === null} aria-live="polite">
        {active === "plr" && <>
          <h3>Past Life Regression (PLR)</h3>
          <p className="ssf-regression-tagline">Exploring beyond the present life. Understanding the patterns within.</p>
          <p>Have you ever experienced an unexplained fear, a strong connection with someone you have just met, a recurring emotional pattern, or a deep sense of familiarity with a place you have never visited before?</p>
          <p>Sometimes, we experience emotions, fears and recurring difficulties that we struggle to understand through the known experiences of our present life.</p>
          <p>Within spiritual traditions that recognise reincarnation, such experiences are sometimes understood in relation to previous lifetimes.</p>
          <h4>What is Past Life Regression?</h4>
          <p>Past Life Regression is a hypnotherapeutic approach that uses guided deep relaxation and focused awareness to explore images, emotions, sensations and experiences perceived as belonging to previous lifetimes.</p>
          <p>During the process, individuals may explore experiences that feel meaningful to them and reflect on their possible relationship with present-day emotional difficulties, beliefs, relationships and recurring life patterns.</p>
          <h4>What Can We Explore Through Past Life Regression?</h4>
          <ul>{["Unexplained fears and phobias", "Recurring emotional and behavioural patterns", "Relationship difficulties and emotional attachments", "Unexplained connections with people and places", "Recurring dreams and inner imagery", "Feelings of guilt, grief, anger or insecurity", "Limiting beliefs and self-sabotaging patterns", "Questions about life purpose and spiritual growth"].map(item => <li key={item}>{item}</li>)}</ul>
          <h4>How Does It Help?</h4>
          <p>Past Life Regression provides an opportunity to explore the emotional meaning of experiences that arise during a session.</p>
          <p>Through guided exploration, emotional processing and reflection, individuals may develop a different perspective on their present difficulties, greater self-awareness, emotional understanding and healthier ways of responding to longstanding patterns.</p>
          <p className="ssf-regression-focus"><strong>Primary Focus:</strong> Exploring experiences perceived as belonging to previous lifetimes and their possible relationship to present difficulties, while encouraging emotional understanding, acceptance, self-discovery and personal growth.</p>
          <p>At Science &amp; Spirituality Foundation, Past Life Regression is approached with sensitivity, informed consent, client readiness and respect for each individual's personal and spiritual beliefs.</p>
        </>}
        {active === "womb" && <>
          <h3>Womb Regression</h3>
          <p className="ssf-regression-tagline">Exploring the earliest chapter of our present life.</p>
          <p>Our journey begins much before we are born. The nine months spent in the mother's womb represent an important period of physical, neurological and emotional development.</p>
          <p>During pregnancy, a developing child is influenced by the mother's physiological condition, emotional wellbeing, nutrition and surrounding environment. Parental relationships, family circumstances and the emotional atmosphere at home may also indirectly influence prenatal development through their effects on maternal wellbeing.</p>
          <h4>What Can Influence a Child During Pregnancy?</h4>
          <ul>{["Mother's emotional and physical wellbeing", "Parental relationships and family circumstances", "Stress, fear, anxiety or emotional disturbances experienced by the mother", "Feelings of love, acceptance, security and support within the family", "Surrounding social and environmental conditions", "Significant life events experienced during pregnancy"].map(item => <li key={item}>{item}</li>)}</ul>
          <p>These prenatal influences may contribute to a child's developing stress-response systems and emotional development, alongside genetics, childhood experiences and later life circumstances.</p>
          <h4>What is Womb Regression?</h4>
          <p>Womb Regression is a hypnotherapeutic approach that uses guided relaxation and imagery to explore feelings, sensations and emotional themes associated with the period spent in the mother's womb.</p>
          <p>It provides an opportunity to reflect on possible connections between our earliest developmental experiences and present-day emotional patterns, such as insecurity, fear, attachment difficulties and feelings of rejection or lack of belonging.</p>
          <p>The focus is on understanding and working with the emotional responses that arise during the session, rather than establishing literal memories of life inside the womb.</p>
          <p className="ssf-regression-focus"><strong>Primary Focus:</strong> Exploring emotional themes associated with the earliest stages of our present life and their possible relationship to present difficulties, while developing emotional understanding, acceptance, compassion and a greater sense of inner security.</p>
          <p>At Science &amp; Spirituality Foundation, Womb Regression is approached with sensitivity, informed consent and respect for each individual's unique experiences.</p>
        </>}
        {active === "age" && <>
          <h3>Age Regression &amp; Inner Child Healing</h3>
          <p className="ssf-regression-tagline">Understanding our past. Transforming our relationship with it.</p>
          <p>Our experiences during the early years of our present life can influence the way we think, feel, behave, perceive ourselves and relate to others. Childhood experiences, emotional wounds and unmet emotional needs may continue to influence our adult lives.</p>
          <h4>Age Regression</h4>
          <p>Age Regression is a hypnotherapeutic technique that guides individuals to explore experiences, emotions and perceptions associated with earlier stages of their present life, particularly childhood, adolescence and other significant periods of growing up.</p>
          <p>It helps individuals reflect on how earlier experiences may be connected to their present emotional difficulties, fears, insecurities, beliefs and recurring behavioural patterns.</p>
          <p className="ssf-regression-focus"><strong>Primary Focus:</strong> Exploring earlier experiences of this life and their possible relationship to present difficulties.</p>
          <h4>Inner Child Healing</h4>
          <p>Within us, we may still carry emotions, fears, unmet needs and beliefs developed during our childhood. These may influence our self-confidence, relationships, emotional reactions and sense of security in adulthood.</p>
          <p>Inner Child Healing focuses on reconnecting with our younger selves, understanding their emotional needs and developing a more compassionate relationship with ourselves.</p>
          <p>It may involve compassionate dialogue, guided imagery, emotional processing and developing healthier ways of responding to longstanding emotional patterns.</p>
          <p className="ssf-regression-focus"><strong>Primary Focus:</strong> Developing emotional understanding, compassion, safety, and new responses.</p>
          <h4>How They Work Together</h4>
          <p>Age Regression helps us explore earlier experiences of our present life, while Inner Child Healing focuses on working with the emotional meaning and impact those experiences may hold for us today.</p>
          <p>Together, these approaches encourage greater self-awareness, self-acceptance, emotional understanding and personal growth.</p>
          <p>At Science &amp; Spirituality Foundation, these approaches are guided by client readiness, informed consent, practitioner competence and responsible therapeutic practice.</p>
        </>}
      </div>
    </section>
  );
}
