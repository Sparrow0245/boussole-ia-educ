const SCENARIOS = {
  revision: {
    risque: "Substitution cognitive et illusion de maîtrise (dette cognitive).",
    gardeFou:
      "Imposer un temps de rappel actif sans IA avant toute question, puis exiger que l'élève explique pourquoi une proposition est juste ou fausse."
  },
  redaction: {
    risque: "Délégation de la pensée structurée et plausibilité conversationnelle.",
    gardeFou:
      "Interdire la génération de paragraphes complets à la place de l'élève ; limiter l'usage au questionnement, au repérage d'angles morts ou à la relecture critique."
  },
  recherche: {
    risque: "Plausibilité conversationnelle et biais (chausse-trappes / toboggans algorithmiques).",
    gardeFou:
      "Ne jamais traiter une réponse générée comme une source : exiger le retour aux sources primaires, manuels ou documents validés par l'enseignant."
  },
  conception: {
    risque: "Non-alignement, mésalignement ou désalignement pédagogique et supervision formelle.",
    gardeFou:
      "Partir des objectifs d'apprentissage, documenter les limites de l'outil et conserver un contrôle humain effectif sur les consignes, données et évaluations."
  }
};

function renderScenario() {
  const select = document.getElementById("scenario-select");
  const target = document.getElementById("scenario-result");
  if (!select || !target) return;

  const item = SCENARIOS[select.value];
  target.innerHTML =
    "<p><strong>Risque dominant :</strong> " + item.risque + "</p>" +
    "<p style='margin-bottom:0;'><strong>Garde-fou à appliquer :</strong> " + item.gardeFou + "</p>";
}

document.addEventListener("DOMContentLoaded", () => {
  renderScenario();

  const scenarioSelect = document.getElementById("scenario-select");
  if (scenarioSelect) {
    scenarioSelect.addEventListener("change", renderScenario);
  }

  const diagForm = document.getElementById("diagnostic-form");
  if (diagForm) {
    diagForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(diagForm);
      const score = Number(data.get("q1")) + Number(data.get("q2")) + Number(data.get("q3"));
      const resBox = document.getElementById("diagnostic-result");

      let profil = "";
      let reco = "";
      if (score <= 4) {
        profil = "Profil à risque de substitution / technoconsommation";
        reco =
          "Recentrer la tâche sur l'effort de l'élève, imposer la vérification des sources et clarifier le cadre de l'enseignant (repères SAMR / PPAI / DRANE).";
      } else if (score <= 7) {
        profil = "Profil intermédiaire (usage en cours de structuration)";
        reco =
          "Renforcer l'autonomie critique des élèves sur la plausibilité des réponses et expliciter les critères d'évaluation hors génération automatique.";
      } else {
        profil = "Profil encadré et orienté agentivité";
        reco =
          "Maintenir ce cadrage : l'outil reste un appui ciblé au service des objectifs pédagogiques sous supervision humaine active.";
      }

      resBox.hidden = false;
      resBox.innerHTML =
        "<p><strong>" + profil + " (score : " + score + "/9)</strong></p>" +
        "<p style='margin-bottom:0;'>" + reco + "</p>";
    });
  }

  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const role = document.getElementById("etablissement-role").value.trim();
      const besoin = document.getElementById("besoin").value.trim();
      const resBox = document.getElementById("contact-result");

      resBox.hidden = false;
      resBox.innerHTML =
        "<p><strong>Demande enregistrée localement dans le navigateur.</strong></p>" +
        "<p style='margin-bottom:0;'>Profil : <strong>" + role + "</strong> — Besoin : <strong>" + besoin + "</strong>. " +
        "Pour une transmission effective, pense à relier ce formulaire à un service d'envoi (ex. Formspree) ou à indiquer ton adresse de contact.</p>";
    });
  }
});
