// Chemistry learning app with two full modules: State of Matter and Atoms, Elements and Compounds
// Includes dropdown topic selection, summaries, quizzes, and score results

import React, { useState } from 'react';

const chemistryModules = {
  'State of Matter': {
    topics: {
      'Solids, Liquids and Gases': {
        summary: 'Matter exists in three main states: solids, liquids, and gases. Solids have fixed shape and volume, liquids have fixed volume but take the shape of their container, and gases have neither fixed shape nor volume. The particles in solids are closely packed, in liquids they are less tightly packed, and in gases they are far apart and move freely.',
        questions: [
          { q: 'Which state of matter has a definite shape and volume?', options: ['Solid', 'Liquid', 'Gas'], answer: 'Solid' },
          { q: 'Which state of matter takes the shape of its container but has fixed volume?', options: ['Gas', 'Solid', 'Liquid'], answer: 'Liquid' },
          { q: 'In which state of matter are particles far apart and move freely?', options: ['Solid', 'Liquid', 'Gas'], answer: 'Gas' },
          { q: 'Which state of matter has the strongest forces between particles?', options: ['Solid', 'Gas', 'Liquid'], answer: 'Solid' }
        ]
      },
      'The Kinetic Particle Theory of Matter': {
        summary: 'The kinetic particle theory explains the properties of matter in terms of the motion of particles. It states that all matter is made up of tiny particles that are constantly moving. The energy and movement of these particles determine the state of the matter.',
        questions: [
          { q: 'What does the kinetic particle theory explain?', options: ['Motion of planets', 'Properties of matter', 'Structure of atoms'], answer: 'Properties of matter' },
          { q: 'According to the theory, what are all substances made up of?', options: ['Energy', 'Particles', 'Atoms only'], answer: 'Particles' },
          { q: 'Which state of matter has the fastest moving particles?', options: ['Solid', 'Liquid', 'Gas'], answer: 'Gas' },
          { q: 'What determines the state of matter?', options: ['Size of particles', 'Energy of particles', 'Color of particles'], answer: 'Energy of particles' }
        ]
      },
      'Changes of State': {
        summary: 'Changes of state occur when matter transitions from one state to another due to heating or cooling. Common changes include melting, freezing, boiling, condensation, and sublimation. These processes involve energy transfer but do not change the substance’s chemical composition.',
        questions: [
          { q: 'What change occurs when a solid turns into a liquid?', options: ['Freezing', 'Melting', 'Boiling'], answer: 'Melting' },
          { q: 'What process changes a liquid into a gas?', options: ['Condensation', 'Boiling', 'Freezing'], answer: 'Boiling' },
          { q: 'Which change of state involves gas turning into liquid?', options: ['Condensation', 'Evaporation', 'Sublimation'], answer: 'Condensation' },
          { q: 'During melting, what happens to the particles?', options: ['They move slower', 'They gain energy', 'They stop moving'], answer: 'They gain energy' }
        ]
      },
      'Effects of Temperature or Pressure on Gas Volume': {
        summary: 'The volume of a gas changes with temperature and pressure. According to Boyle’s Law, at constant temperature, pressure and volume are inversely related. According to Charles’s Law, at constant pressure, gas volume increases with temperature.',
        questions: [
          { q: 'What happens to gas volume when temperature increases at constant pressure?', options: ['It decreases', 'It remains constant', 'It increases'], answer: 'It increases' },
          { q: 'According to Boyle’s Law, pressure and volume are:', options: ['Directly related', 'Inversely related', 'Unrelated'], answer: 'Inversely related' },
          { q: 'When pressure increases at constant temperature, gas volume:', options: ['Increases', 'Decreases', 'Stays the same'], answer: 'Decreases' },
          { q: 'Which law relates temperature and gas volume?', options: ['Charles’s Law', 'Boyle’s Law', 'Newton’s Law'], answer: 'Charles’s Law' }
        ]
      },
      'Diffusion': {
        summary: 'Diffusion is the movement of particles from a region of higher concentration to a region of lower concentration until evenly spread. It occurs faster in gases than in liquids due to greater particle movement.',
        questions: [
          { q: 'What is diffusion?', options: ['Movement of heat', 'Movement of particles from high to low concentration', 'Flow of current'], answer: 'Movement of particles from high to low concentration' },
          { q: 'In which state of matter does diffusion occur fastest?', options: ['Solid', 'Liquid', 'Gas'], answer: 'Gas' },
          { q: 'Diffusion continues until:', options: ['All particles stop moving', 'Concentration is uniform', 'Temperature decreases'], answer: 'Concentration is uniform' },
          { q: 'Why is diffusion faster in gases?', options: ['Particles are closer', 'Particles move freely', 'Particles have more mass'], answer: 'Particles move freely' }
        ]
      }
    }
  },
  'Atoms, Elements and Compounds': {
    topics: {
      'Elements': {
        summary: 'An element is a pure substance made up of only one type of atom. It cannot be broken down into simpler substances by chemical means. Examples include oxygen, hydrogen, and carbon.',
        questions: [
          { q: 'What is an element made of?', options: ['Different atoms', 'Same type of atoms', 'Compounds'], answer: 'Same type of atoms' },
          { q: 'Which of the following is an element?', options: ['Water', 'Hydrogen', 'Salt'], answer: 'Hydrogen' },
          { q: 'How can an element be broken down?', options: ['By heating', 'By chemical means', 'It cannot be broken down'], answer: 'It cannot be broken down' },
          { q: 'Which of these is not an element?', options: ['Oxygen', 'Carbon dioxide', 'Nitrogen'], answer: 'Carbon dioxide' }
        ]
      },
      'Compounds': {
        summary: 'A compound is formed when two or more elements chemically combine in fixed proportions. Compounds have different properties from their constituent elements. Examples include water (H₂O) and carbon dioxide (CO₂).',
        questions: [
          { q: 'What forms when elements chemically combine?', options: ['Mixture', 'Compound', 'Solution'], answer: 'Compound' },
          { q: 'Which of these is a compound?', options: ['Oxygen', 'Hydrogen', 'Water'], answer: 'Water' },
          { q: 'What is true about compounds?', options: ['They have same properties as elements', 'They have different properties', 'They cannot be separated'], answer: 'They have different properties' },
          { q: 'Which method separates compounds?', options: ['Chemical reaction', 'Filtration', 'Evaporation'], answer: 'Chemical reaction' }
        ]
      },
      'Mixtures': {
        summary: 'A mixture contains two or more substances physically combined but not chemically bonded. Each substance retains its own properties, and mixtures can be separated by physical methods like filtration or distillation.',
        questions: [
          { q: 'What type of combination is a mixture?', options: ['Chemical', 'Physical', 'Nuclear'], answer: 'Physical' },
          { q: 'How can mixtures be separated?', options: ['By chemical reaction', 'By physical methods', 'They cannot be separated'], answer: 'By physical methods' },
          { q: 'Which of these is a mixture?', options: ['Air', 'Water', 'Carbon dioxide'], answer: 'Air' },
          { q: 'Do substances in mixtures lose their properties?', options: ['Yes', 'No', 'Sometimes'], answer: 'No' }
        ]
      },
      'Inside Atoms': {
        summary: 'Atoms consist of a nucleus made of protons and neutrons, with electrons orbiting around the nucleus. The number of protons determines the element’s identity, and electrons determine its chemical behavior.',
        questions: [
          { q: 'What are the main parts of an atom?', options: ['Protons and electrons only', 'Protons, neutrons, and electrons', 'Neutrons only'], answer: 'Protons, neutrons, and electrons' },
          { q: 'Where are electrons found?', options: ['In the nucleus', 'Orbiting the nucleus', 'Mixed with protons'], answer: 'Orbiting the nucleus' },
          { q: 'What determines an element’s identity?', options: ['Number of electrons', 'Number of protons', 'Number of neutrons'], answer: 'Number of protons' },
          { q: 'Which particles have positive charge?', options: ['Protons', 'Neutrons', 'Electrons'], answer: 'Protons' }
        ]
      }
    }
  }
};

export default function ChemistryApp() {
  const [selectedModule, setSelectedModule] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState({});

  const module = chemistryModules[selectedModule];
  const topic = module?.topics[selectedTopic];

  const handleAnswer = (question, option) => {
    setAnswers({ ...answers, [question]: option });
  };

  const handleSubmit = () => {
    if (!topic) return;
    let newScore = 0;
    topic.questions.forEach((q) => {
      if (answers[q.q] === q.answer) newScore += 1;
    });
    setScore(newScore);
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">Chemistry App</h1>

        <div className="mb-4">
          <label className="font-semibold">Select Module:</label>
          <select
            className="w-full border p-2 rounded mt-2"
            value={selectedModule}
            onChange={(e) => {
              setSelectedModule(e.target.value);
              setSelectedTopic('');
              setSubmitted(false);
              setAnswers({});
            }}
          >
            <option value="">-- Choose Module --</option>
            {Object.keys(chemistryModules).map((mod) => (
              <option key={mod} value={mod}>{mod}</option>
            ))}
          </select>
        </div>

        {module && (
          <div className="mb-4">
            <label className="font-semibold">Select Topic:</label>
            <select
              className="w-full border p-2 rounded mt-2"
              value={selectedTopic}
              onChange={(e) => {
                setSelectedTopic(e.target.value);
                setSubmitted(false);
                setAnswers({});
              }}
            >
              <option value="">-- Choose Topic --</option>
              {Object.keys(module.topics).map((top) => (
                <option key={top} value={top}>{top}</option>
              ))}
            </select>
          </div>
        )}

        {topic && (
          <div>
            <h2 className="text-2xl font-bold text-blue-600 mb-4">{selectedTopic}</h2>
            <p className="mb-4 text-gray-700">{topic.summary}</p>

            {topic.questions.map((q, i) => (
              <div key={i} className="mb-4 p-4 border rounded-lg">
                <p className="font-semibold mb-2">{q.q}</p>
                {q.options.map((opt) => (
                  <label key={opt} className="block">
                    <input
                      type="radio"
                      name={q.q}
                      value={opt}
                      checked={answers[q.q] === opt}
                      onChange={() => handleAnswer(q.q, opt)}
                      className="mr-2"
                    />
                    {opt}
                  </label>
                ))}
              </div>
            ))}

            {!submitted ? (
              <button
                onClick={handleSubmit}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
              >
                Submit Answers
              </button>
            ) : (
              <div className="mt-4 text-lg font-semibold text-green-700">
                You scored {score} out of {topic.questions.length}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
