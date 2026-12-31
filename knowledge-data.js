// Shared teaching records for the integrated sociology of scientific knowledge atlas.
// Sources are reading pathways specific to an item or relation, not a verified quotation database.
const KA_REF={
 astronomy:{track:'world',mosaic:'medieval.world',node:'astronomy.3'},chemistry:{track:'chem',mosaic:'classical.chem',node:'chemistry.3'},
 evolution:{track:'life',mosaic:'classical.life',node:'evolution.3'},germs:{track:'health',mosaic:'classical.health',node:'germs.3'},
 thermo:{track:'energy',mosaic:'classical.energy',node:'thermo.3'},quantum:{track:'matter',mosaic:'modern.matter',node:'quantum.6'},
 tectonics:{track:'earth',mosaic:'modern.world',node:'tectonics.7'},computing:{track:'number',mosaic:'modern.number',node:'computing.7'},
 maragha:{track:'world',mosaic:'maragha.world',node:'astronomy.2'},qing:{track:'world',mosaic:'qing.world',node:'event.qing-calendar'},
 india:{track:'method',mosaic:'india.method',node:'india.method'},optics:{track:'light',mosaic:'islam.light',node:'event.alhazen'},
 maya:{track:'number',mosaic:'maya.number',node:'maya.number'},inka:{track:'number',mosaic:'inka.number',node:'inka.number'},
 timbuktu:{track:'language',mosaic:'timbuktu.language',node:'event.timbuktu-ms'},kerala:{track:'number',mosaic:'kerala.number',node:'kerala.number'},
 egypt:{track:'craft',mosaic:'egypt.craft',node:'egypt.craft'},babylon:{track:'world',mosaic:'babylon.world',node:'babylon.world'},
 song:{track:'craft',mosaic:'song.craft',node:'event.chinese-print'},greek:{track:'method',mosaic:'greek.method',node:'greek.method'},
 medieval:{track:'method',mosaic:'medieval.method',node:'event.toledo'},islam:{track:'method',mosaic:'islam.method',node:'event.baghdad'},
};
const KA_READING={
 maragha:['George Saliba, Islamic Science and the Making of the European Renaissance (2007).','F. Jamil Ragep, Tusi and Copernicus: The Earth’s Motion in Context, Science in Context (2001).'],
 qing:['Benjamin Elman, On Their Own Terms: Science in China, 1550–1900 (2005).','Catherine Jami, “European Science in China” or “Western Learning”? (2006)|https://www.cambridge.org/core/services/aop-cambridge-core/content/view/01EDBF839042913854EAA32ED358CD23/S0269889700003513a.pdf/european-science-in-china-or-western-learning-representations-of-cross-cultural-transmission-1600-1800.pdf'],
 india:['Stanford Encyclopedia of Philosophy, Epistemology in Classical Indian Philosophy|https://plato.stanford.edu/archives/fall2024/entries/epistemology-india/','Stanford Encyclopedia of Philosophy, Analytic Philosophy in Early Modern India|https://plato.stanford.edu/entries/early-modern-india/'],
 optics:['Ibn al-Haytham, Book of Optics, trans. A. I. Sabra (1989).','Oxford Research Encyclopedia, Medieval Optics|https://academic.oup.com/reference/62384/reference-article-abstract/555071681','Stanford Encyclopedia of Philosophy, Johannes Kepler|https://plato.stanford.edu/entries/kepler/'],
 maya:['Anthony Aveni, Skywatchers (2001).','Michael D. Coe and Mark Van Stone, Reading the Maya Glyphs (2005).'],
 inka:['Gary Urton, Signs of the Inka Khipu (2003).','Terence D’Altroy, The Incas (2014).'],
 timbuktu:['Library of Congress, Ancient Manuscripts from the Desert Libraries of Timbuktu|https://www.loc.gov/exhibits/mali/mali-exhibit.html','Library of Congress, On the Calculation of Numbers in the Science of Astronomy|https://www.loc.gov/item/2021667146/','Shamil Jeppie and Souleymane Bachir Diagne, The Meanings of Timbuktu (2008).'],
 kerala:['Kim Plofker, Mathematics in India (2009).','K. V. Sarma et al., Ganita-Yukti-Bhasa (Rationales in Mathematical Astronomy) of Jyesthadeva (2008).'],
 egypt:['Annette Imhausen, Mathematics in Ancient Egypt (2016).','James P. Allen, The Art of Medicine in Ancient Egypt (2005).'],
 babylon:['Francesca Rochberg, The Heavenly Writing (2004).','Hermann Hunger and David Pingree, Astral Sciences in Mesopotamia (1999).'],
 song:['Joseph Needham, Science and Civilisation in China, Vol. 3: Mathematics and the Sciences of the Heavens and the Earth (1959).','Tsien Tsuen-Hsuin, Paper and Printing, Science and Civilisation in China (1985).'],
 greek:['G. E. R. Lloyd, Early Greek Science: Thales to Aristotle (1970).','Reviel Netz, The Shaping of Deduction in Greek Mathematics (1999).'],
 medieval:['Edward Grant, The Foundations of Modern Science in the Middle Ages (1996).','Charles Burnett, The Coherence of the Arabic-Latin Translation Program in Toledo (2001).'],
 islam:['Dimitri Gutas, Greek Thought, Arabic Culture (1998).','Ahmad Dallal, Islam, Science, and the Challenge of History (2010).','Metropolitan Museum of Art, Astronomy and Astrology|https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-four/astronomy-and-astrology']
};
for(const c of CASES)KA_READING[c.id]=c.sources;
const KA_CONTROVERSIES=[
{id:'astronomy',name:'The motion of the heavens',question:'Does Earth move, and what would establish its motion?',region:'Mediterranean · Islamicate world · Europe',positions:[
['ptol','Geocentric astronomy',150,'Earth remains near the center of the cosmos. Geometrical constructions predict celestial positions.','Long observational and mathematical tradition; broadly compatible with influential Aristotelian physics.','Some devices raised physical questions; later observations challenged specific configurations.','astronomy.0'],
['cop','Copernican astronomy',1543,'Earth rotates and orbits the Sun; planetary retrograde motion reflects relative motion.','Planetary ordering and coherent treatment of relative motion.','Early version retained circular devices and had to answer objections about terrestrial motion and undetected parallax.','astronomy.3'],
['tycho','Tychonic astronomy',1588,'Other planets orbit the Sun while the Sun revolves around a stationary Earth.','Precise observations and compatibility with a stationary Earth; shares many observational predictions with heliocentrism.','A different physical framework was required to account for dynamics.','astronomy.4'],
['kep','Keplerian dynamics',1609,'Elliptical planetary paths and unequal orbital speeds are related to physical inquiry.','Tycho’s Mars records provided demanding constraints.','A satisfactory general mechanics remained to be developed.','astronomy.5']],
stages:[[1543,'Competing mathematical arrangements','Copernicus publishes a mathematically reorganized system. Ptolemaic techniques remain useful and a moving Earth seems physically implausible to many.','Available: naked-eye records, positional calculations, terrestrial experience.','No telescopic observations or Newtonian gravitation yet.','astronomy.3'],[1588,'A serious third option','Tycho proposes a geoheliocentric arrangement. The rivalry now cannot be reduced to Ptolemy versus Copernicus.','Precision observations and lack of detectable annual stellar parallax.','No conclusive physical test among all systems.','astronomy.4'],[1610,'Telescopic evidence','Moons of Jupiter and phases of Venus constrain celestial arrangements. Full phases conflict with traditional Ptolemaic Venus models but fit Tychonic and Copernican arrangements.','Telescopic images, credibility of the instrument, geometrical interpretation.','The observations do not alone demonstrate Earth’s annual motion.','astronomy.6'],[1687,'A dynamical reorganization','Newton connects motion on Earth and in the heavens mathematically. Keplerian regularities gain a broader physical framework.','Orbital laws and laws of motion, gravitation, mathematical consequences.','Reception is gradual and Cartesian alternatives persist.','astronomy.7']]},
{id:'chemistry',name:'Combustion and the chemical revolution',question:'What changes when a body burns or a metal calcines?',region:'Europe · transregional',positions:[
['phl','Phlogiston',1700,'Combustible bodies contain a principle released in burning; reduction can restore it.','Unifies familiar workshop and laboratory transformations.','The mass increase of many calcined metals poses an explanatory problem.','chemistry.1'],
['oxy','Oxygen chemistry',1777,'Combustion and calcination involve chemical combination with oxygen.','Mass accounting in closed systems and study of distinct gases.','Some early oxygen claims, including a universal acid principle, require later revision.','chemistry.3'],
['atom','Quantitative atomic chemistry',1808,'Elements combine in characteristic quantitative ratios.','Compositional accounting and experimental proportional relations.','Atomic weights and formulas remain under investigation.','chemistry.5']],
stages:[[1700,'A framework for combustion','Phlogiston accounts organize combustion and reduction.','Workshop transformations and qualitative patterns.','Systematic isolation of many gases is still ahead.','chemistry.1'],[1750,'New experimental objects','Pneumatic experiments distinguish gases. Their interpretation is not predetermined by isolation.','Gas collection, reaction tests, different properties of airs.','Rival accounts can explain the same experiment differently.','chemistry.2'],[1777,'Competing interpretation','Lavoisier develops oxygen-based explanations through quantitative work.','Balances, enclosed vessels and recombination.','Chemists disagree over explanatory language and experimental meaning.','chemistry.3'],[1808,'Reorganized chemical practice','Nomenclature and atomic accounts strengthen new ways of classifying composition.','Quantitative proportions and standardized names.','Some commitments are modified; phlogiston’s historical success needs explaining.','chemistry.5']]},
{id:'evolution',name:'Inheritance, variation and selection',question:'How are continuously varying traits and discrete inheritance related?',region:'Europe · North America · transregional',positions:[
['sel','Natural selection',1859,'Differential reproduction on heritable variation can transform populations.','Natural history, biogeography, analogy with breeding, common descent.','Mechanisms of heredity and variation were unresolved.','evolution.3'],
['mendel','Mendelian inheritance',1866,'Inherited factors segregate through generations according to discernible patterns.','Controlled crosses and numerical ratios.','Many continuous traits have complex inheritance.','evolution.4'],
['bio','Biometry',1890,'Continuous variation is studied statistically at population scale.','Correlation, distributions and systematic measurement.','Statistical description does not alone specify transmission mechanisms.','evolution.5'],
['pop','Population genetics',1930,'Multiple inherited factors, selection and other processes may produce continuous variation.','Mathematical population models integrate genetics and population change.','Different evolutionary processes retain distinct explanatory roles.','evolution.6']],
stages:[[1859,'Selection proposed','Darwin and Wallace formulate selection in the context of varied accounts of species change.','Variation, divergence and classification.','The basis of hereditary transmission remains contested.','evolution.3'],[1866,'Hybridization ratios','Mendel publishes experiments on peas; their wider role in evolutionary theory is not yet established.','Crosses and numerical patterns.','Later genetics has not yet been institutionalized.','evolution.4'],[1900,'Mendelian and biometric research','Different kinds of experimental and statistical evidence organize divergent research programmes.','Discrete ratios versus continuous distributions.','The relationship is a substantive mathematical and empirical problem.','evolution.5'],[1942,'A synthesis','Population genetics and other fields are integrated into a broad evolutionary synthesis.','Allele frequencies, selection, distributions and speciation.','Later molecular and developmental evidence extends the account.','evolution.7']]},
{id:'germs',name:'Disease causation and transmission',question:'How can we identify the causes of infectious disease?',region:'Europe · transregional',positions:[
['mia','Miasmatic and sanitary accounts',1830,'Foul environments contribute to illness, with air quality and decay important in influential accounts.','Observed mortality in unhealthy urban settlements; sanitation could be effective.','Correlations did not identify the precise transmission mechanism.','germs.0'],
['con','Contagion and waterborne accounts',1840,'Diseases can be transmitted by contact, materials or contaminated water.','Patterns of exposure and outbreaks; comparative population evidence.','Causal agents could remain unobserved and diseases differ.','germs.1'],
['micro','Microbial causation',1857,'Specific organisms can contribute to particular infectious processes.','Microscopy, experimental fermentation, isolation and culture.','Host susceptibility and environmental conditions still matter.','germs.5']],
stages:[[1830,'Reform before consensus','Urban sanitation is promoted in response to high mortality.','Housing, waste, mortality patterns.','Effective practice does not by itself verify miasma.','germs.0'],[1854,'Exposure as evidence','Snow investigates cholera using water-source comparisons and local reports.','Exposure patterns and spatial distribution.','The agent is not established by geographic mapping alone.','germs.2'],[1867,'Microbial reasoning in clinical practice','Antisepsis changes surgical procedures; observational and laboratory lines develop together.','Controlled microbial studies and surgical outcomes.','Not every disease follows one causal model.','germs.4'],[1882,'Organisms and disease specificity','Koch links a particular bacterium to tuberculosis using laboratory methods.','Culture, staining, and experimental investigation.','Multiple causal levels remain essential.','germs.5']]},
{id:'thermo',name:'The nature of heat',question:'Is heat a substance, a form of energy transfer, or a statistical phenomenon?',region:'Europe · transregional',positions:[
['cal','Caloric theory',1824,'Heat was treated as a conserved substance in influential theories.','Carnot’s engine analysis yielded important efficiency relations.','Mechanical production of heat creates difficulties for material caloric.','thermo.1'],
['eq','Mechanical equivalence',1843,'Quantitative work input and heat transfer can be related.','Carefully measured mechanical and thermal changes.','Macroscopic irreversibility still needs explanation.','thermo.2'],
['kin','Kinetic and statistical accounts',1860,'Macroscopic thermal regularities emerge from molecular motion and statistical distributions.','Gas properties, probability and mechanics.','Irreversibility and the status of microscopic assumptions invite further debate.','thermo.4']],
stages:[[1824,'Ideal engine analysis','Carnot uses caloric premises to investigate efficiency.','Reversible cycles and temperature differences.','Successful results can survive changes to the underlying theory.','thermo.1'],[1843,'Measuring equivalence','Joule links work and heat through quantitative experiments.','Measured work input and temperature changes.','The interpretation and universality of conservation remain debated.','thermo.2'],[1850,'Thermodynamic laws','Energy conservation and entropy constraints reorganize theory.','Heat-engine reasoning and measurements.','Molecular explanations are not entailed by macroscopic laws.','thermo.3'],[1877,'Statistical explanation','Boltzmann develops probabilistic accounts of thermodynamic regularities.','Microscopic states and statistical reasoning.','Reversibility and irreversibility remain foundational problems.','thermo.5']]},
{id:'quantum',name:'Quantum mechanics and physical reality',question:'What does the quantum formalism tell us about the world?',region:'Europe · global',positions:[
['matrix','Matrix mechanics',1925,'Observable transition quantities are represented by noncommuting arrays.','Spectroscopy and a formal departure from classical trajectories.','Meaning of the formalism and measurement remains a question.','quantum.4'],
['wave','Wave mechanics',1926,'Matter states follow a wave-equation representation.','Atomic energy spectra and mathematical equivalence with matrix mechanics.','The physical meaning of the wavefunction is disputed.','quantum.5'],
['context','Contextual / probabilistic accounts',1927,'Predictions are expressed through probabilities with an emphasis on measurement context.','Successful experimental predictions and complementary descriptions.','Measurement and reality are interpreted in multiple ways.','quantum.6'],
['complete','Completeness challenge',1935,'The quantum description may not exhaust physical reality.','EPR reasoning about correlated systems and completeness.','Subsequent Bell-type tests constrain local hidden-variable accounts under stated assumptions.','quantum.7']],
stages:[[1925,'A new formal approach','Matrix mechanics recasts atomic dynamics around observable transition quantities.','Spectra and mathematical rules.','Wave mechanics has not yet emerged.','quantum.4'],[1926,'A second representation','Schrödinger develops wave mechanics. Relations between the two approaches become clear.','Wave equations, energy eigenvalues and mathematical correspondence.','A shared formalism does not resolve ontology.','quantum.5'],[1935,'Completeness debated','EPR and Bohr debate what predictions establish about reality.','Thought experiments and correlated-system predictions.','Bell’s theorem and later experiments are still in the future.','quantum.7'],[1982,'Experimental constraints','Bell-type experimental tests constrain classes of local hidden-variable explanations.','Correlated measurements under explicit experimental assumptions.','Interpretation plurality persists; empirical success is not a single ontology.','quantum.7']]},
{id:'tectonics',name:'The moving Earth',question:'Can continents move, and by what mechanism?',region:'Global',positions:[
['fix','Fixist models',1900,'Large-scale horizontal movement is not a central assumption; geology invokes various vertical and local processes.','Established geological traditions and objections to proposed drift forces.','Cross-ocean correspondences require explanation.','tectonics.1'],
['drift','Continental drift',1912,'Continents have moved from an earlier joined configuration.','Coastline, fossil, geological and paleoclimate patterns.','Initial driving mechanisms faced strong objections.','tectonics.2'],
['spread','Seafloor spreading',1962,'New oceanic crust forms along ridges and is recycled elsewhere.','Ocean-floor mapping and magnetic and seismic evidence.','Must connect ocean dynamics and continental movement.','tectonics.6'],
['plates','Plate tectonics',1968,'Relative motions of plates unify diverse observations.','Magnetic stripes, transforms, earthquake locations and spreading.','Detailed driving processes remain active research.','tectonics.7']],
stages:[[1912,'Drift proposed','Wegener synthesizes evidence across continents.','Geographical fit, rocks, fossils, climate.','A convincing physical mechanism is missing.','tectonics.2'],[1931,'Possible driving mechanisms','Holmes develops convection reasoning.','Heat and slow circulation in Earth’s interior.','Limited direct evidence of ocean-floor processes.','tectonics.3'],[1962,'A new empirical object','Ocean maps and spreading models alter the controversy.','Ridges, trenches and ocean-floor structure.','Magnetic tests and synthesis are developing.','tectonics.6'],[1968,'Plate-tectonic framework','Multiple data streams form a new kinematic framework.','Magnetic reversals, seismicity, spreading and transforms.','Driving forces and regional histories still require investigation.','tectonics.7']]},
{id:'computing',name:'Computational intelligence',question:'What makes a computational system intelligent, and how should we assess it?',region:'Global',positions:[
['sym','Symbolic AI',1956,'Explicit symbols, rules and search can support problem solving and reasoning.','Formal reasoning tasks and program traces.','Brittleness and the cost of representing knowledge.','computing.3'],
['con','Connectionism',1958,'Networks can acquire useful representations through learning from examples.','Pattern recognition and learned weights.','Training and generalization depend on architectures, resources and data.','computing.4'],
['stat','Statistical learning',1990,'Generalization from data can be studied mathematically and empirically.','Evaluation on unseen data, statistical estimation.','Benchmarks can omit important capacities and social contexts.','computing.5'],
['found','Foundation-model and hybrid approaches',2020,'Large pretrained models can be adapted across many tasks and connected to other tools.','Training, adaptation and benchmark performance.','Reliability, grounding, generalization, power and definitions of intelligence remain disputed.','computing.7']],
stages:[[1956,'A research field forms','Research on symbolic reasoning and search becomes institutionalized.','Programs for formal tasks, demonstrations, mathematical theory.','No basis for claims about later large trained models.','computing.3'],[1958,'A learning alternative','Perceptron research explores trainable systems.','Learning behavior on specific tasks.','Early models have specific architectural limitations.','computing.4'],[1990,'Statistical assessment','Learning increasingly emphasizes generalization and measurable performance.','Training and test data, estimation, regularization.','Different task definitions constrain comparisons.','computing.5'],[2020,'Scalable pretrained models','Large-scale neural training and adaptation reconfigure research and deployment.','Compute, data, evaluations and emergent application practices.','Symbolic, hybrid and other approaches continue; claims about intelligence remain contested.','computing.7']]},
{id:'maragha',name:'Planetary models and physical plausibility',question:'Can mathematical planetary devices be reconciled with physical principles?',region:'Islamicate world',positions:[
['p','Ptolemaic mathematical devices',150,'Eccentrics, epicycles and equants support accurate positional calculations.','Geometrical predictions and observations.','Equant motions are difficult to reconcile with some commitments to uniform circles.','astronomy.0'],
['t','Critical geometrical reconstruction',1259,'New combinations of circular motions address inconsistencies without necessarily placing Earth in motion.','Demonstrations of alternative constructions and observational tables.','Mathematical adequacy does not alone settle physical ontology.','astronomy.2']],
stages:[[850,'Translation and development','Arabic astronomical scholarship takes up and develops inherited mathematical models.','Translations, tables and commentary.','Astronomical practice is internally diverse.','astronomy.1'],[1259,'Maragha research','Observatory specialists investigate geometrical alternatives to inherited devices.','Patronage, instruments, mathematical construction.','A revised device does not entail heliocentrism.','astronomy.2'],[1400,'Later modeling traditions','Alternative constructions continue in diverse Islamicate communities.','Geometrical fit and criticism of physical assumptions.','Similarities to later European models require separate evidence of transmission.','maragha.world']]},
{id:'qing',name:'Calendrical authority in late Ming and early Qing China',question:'Who should define the calendar and what counts as reliable celestial calculation?',region:'East Asia',positions:[
['local','Inherited Chinese calendrical scholarship',1500,'Calendrical knowledge is a longstanding responsibility of court astronomical institutions.','Records, time reckoning and bureaucratic expertise.','Predictive performance and dynastic authority are both at stake.','song.world'],
['west','Selected European computational resources',1629,'Jesuit and Chinese collaborators compile and test new calendrical methods.','Translated mathematical techniques and comparison of calculations.','Technical uptake does not imply acceptance of European cosmology as a whole.','event.qing-calendar']],
stages:[[1600,'A court problem','Calendrical expertise serves ritual and administrative order.','Established Chinese calendrical arts and observed phenomena.','Different approaches may coexist.','song.world'],[1629,'Reform and translation','The Ming court commissions calendrical reform; Xu Guangqi and Jesuit collaborators coordinate mathematical work.','Calculations, translated texts and comparative performance.','Authority and political affiliation influence reception.','event.qing-calendar'],[1645,'Selective institutional adoption','The Qing court promulgates a reformed calendar based on the compilation.','Court appraisal and administrative implementation.','Adoption is selective, not a wholesale conversion of intellectual traditions.','qing.world']]},
{id:'india',name:'Sources of warranted knowledge',question:'Which knowledge-generating processes should count as pramāṇa?',region:'South Asia',positions:[
['ny','Nyāya traditions',300,'Knowledge is assessed through recognized sources such as perception, inference, comparison and testimony in classical Nyāya.','Debates over valid cognition, inference, testimony and error.','Internal developments and rival school criteria complicate broad labels.','india.method'],
['bu','Buddhist epistemological traditions',500,'Dignāga and Dharmakīrti develop accounts emphasizing perception and inference.','Analyses of cognition, concept formation and inference.','Philosophical and metaphysical disagreements are carried across texts and centuries.','india.method'],
['nav','Navya-Nyāya',1100,'A new technical vocabulary elaborates classical Nyāya and Vaiśeṣika resources.','Precise conceptual distinctions and argumentation used across scholarly domains.','No single school replaces all Indian epistemology.','india.method']],
stages:[[500,'Distinct schools and problems','Several Sanskrit philosophical traditions debate knowledge sources.','Argument, perception, inference and different accounts of testimony.','School traditions have long histories; dates are anchors, not origins.','india.method'],[700,'Specialized argumentation','Buddhist and Brahmanical epistemologists elaborate competing accounts of cognition.','Textual argument, inference and theories of error.','Terms such as perception may have different meanings across schools.','india.method'],[1200,'New logical idioms','Nyāya and Vaiśeṣika resources are reworked in Navya-Nyāya traditions.','Fine-grained analysis, debate and technical terminology.','Plurality continues rather than a single settled consensus.','india.method']]},
{id:'optics',name:'Vision, light and optical explanation',question:'How does seeing occur, and which parts of the process are geometrically tractable?',region:'Mediterranean · Islamicate world · Europe',positions:[
['emit','Geometrical emission models',100,'Some ancient geometrical optics represents visual rays as proceeding from the eye.','Mathematical geometry of visual fields.','Physical light and the physiology of sight require account.','greek.light'],
['int','Intromission and physical optics',1021,'Light from objects enters the eye; optical reasoning joins geometry to physical processes.','Reflection/refraction arrangements, geometry and studies of sight.','How imaging relates to perceptual experience remains complex.','event.alhazen'],
['ret','Retinal imaging',1604,'An optical image forms on the retina; perception is a further explanatory problem.','Ray geometry and camera obscura analogy.','A geometrical image does not alone explain consciousness or perception.','event.kepler-eye']],
stages:[[100,'Ancient optical traditions','Multiple physical and mathematical accounts of seeing coexist.','Visual geometry and everyday observations.','There is no unitary ancient theory of vision.','greek.light'],[1021,'A physical and geometrical synthesis','Ibn al-Haytham reworks geometrical resources around incoming light.','Investigations of light propagation, reflection and visual perception.','Later translations and revisions are still ahead.','event.alhazen'],[1270,'Latin perspectivism','Latin translation and commentary create new settings for optical inquiry.','Geometrical figures and arguments about visual processes.','Mechanical and physiological explanations differ.','event.perspectiva'],[1604,'Imaging on the retina','Kepler distinguishes retinal image formation from further problems of perception.','Geometrical ray tracing and optical image formation.','The modern science of vision remains a much longer trajectory.','event.kepler-eye']]}
];
// Instrument profiles: name, case/region key, year anchor, family, operational diagram, input, operation, output, epistemic consequence, access, limit, node.
const KA_INSTRUMENTS=[
['Astrolabe','astronomy',1000,'Astronomy','astro','Altitude of a celestial body','Rotate projected celestial grid and sighting rule; read angular scales.','Time, position or calendrical calculation','Portable geometrical representations connect observation to prediction.','Metalworkers, astronomers, navigators and specialist training.','Requires appropriate latitude, calibration and skill; not a direct physical picture of the cosmos.','islam.craft'],
['Telescope','astronomy',1610,'Astronomy','telescope','Light from distant objects','Objective gathers light; eyepiece magnifies image or angular separation.','Enlarged view of celestial phenomena','New observations constrain cosmologies and raise questions about instrumental credibility.','Lens makers, instrument purchasers, trained observers and patrons.','Aberration and viewing conditions complicate interpretation; observations do not alone decide every planetary system.','astronomy.6'],
['Astronomical tables','astronomy',1260,'Calculation','table','Observations and parameters','Apply tabulated periodic relations or modeled positions to a date.','Predicted celestial positions','Makes calculations comparable and usable for calendars and astronomy.','Scribes, observatories, mathematical communities.','Tables can predict well without uniquely establishing physical causes.','maragha.craft'],
['Balance','chemistry',1780,'Measurement','balance','Reactants and products in a specified system','Compare masses before and after a chemical transformation.','Quantitative mass relations','Makes mass accounting an appraisal resource within chemical theory.','Precision engineering, laboratories and agreed standards.','Escaping gases or measurement error can distort apparent mass changes.','chemistry.3'],
['Pneumatic trough','chemistry',1750,'Laboratory','trough','Gas generated in reaction','Deliver gas into an inverted water-filled vessel, displacing liquid.','Isolated sample of gas','Transforms apparently uniform air into comparable experimental objects.','Laboratories, glassware, practical chemistry training.','Soluble gases require alternative collecting methods; isolation alone does not prove a particular theory.','chemistry.2'],
['Comparative collections','evolution',1750,'Classification','collection','Specimens and records of provenance','Classify, preserve, compare homologous and varying traits.','Comparable specimen series','Supports taxonomic and evolutionary inquiry across distant locations.','Museums, gardens, collectors and colonial collecting networks.','Selection and provenance biases condition what is visible; collection can involve coercion and dispossession.','evolution.0'],
['Statistical models','evolution',1930,'Calculation','plot','Observed traits and frequencies','Define variables and model inheritance, selection and population dynamics.','Estimated distributions or theoretical expectations','Connects discrete inheritance and continuous variation.','Quantitative training, data institutions and publication standards.','Assumptions and sampling shape conclusions; fit does not uniquely determine mechanism.','evolution.6'],
['DNA sequencing','evolution',1977,'Laboratory','dna','DNA molecules','Read base order through chemical or electrical measurement methods.','Sequence data for comparison','Enables molecular evidence of variation and inferred ancestry.','Research laboratories, sequencing equipment, data repositories.','Contamination, sample coverage and model choice affect interpretation.','evolution.8'],
['Microscope','germs',1880,'Laboratory','microscope','Light or other signals interacting with a specimen','Magnify and resolve details through lenses or other imaging systems.','Rendered cellular or microbial structures','Makes previously inaccessible structures available for trained observation.','Lens manufacture, staining, preparation, shared images and laboratories.','Visibility is not proof of causation; resolution and preparation shape images.','germs.5'],
['Culture media','germs',1882,'Laboratory','culture','Sample of microorganisms','Provide controlled conditions and nutrients; separate and compare colonies.','Organisms available for identification and testing','Stabilizes microbes as experimental objects.','Lab training, materials, safety protocols and institutional infrastructure.','Not all organisms grow under the same conditions; lab isolates may not reproduce whole-host ecology.','germs.5'],
['Epidemiological maps','germs',1854,'Measurement','map','Case locations, exposure and population records','Map and compare exposures and spatial distribution.','Patterns of incidence and candidate associations','Makes population-level relationships available for investigation.','Public records, interviews, households and health institutions.','Spatial clustering alone cannot establish a causal mechanism.','germs.2'],
['Calorimeter','thermo',1780,'Measurement','calorimeter','Thermal process and temperature changes','Measure heat exchange relative to a known calorimetric system.','Estimated heat transfer','Enables quantitative comparisons between thermal processes.','Precision instruments, calibration and laboratory training.','Heat loss and calibration uncertainty can affect estimates.','thermo.2'],
['Mechanical work apparatus','thermo',1843,'Measurement','joule','Falling weights and water in a vessel','Convert controlled mechanical work into thermal change through stirring.','Measured work and temperature rise','Enables quantitative tests of mechanical equivalence.','Precision workshop and experimental labor.','Requires careful accounting of losses, friction and apparatus heat capacity.','thermo.2'],
['Spectroscope','quantum',1860,'Measurement','spectro','Light emitted or absorbed by matter','Disperse light by wavelength using a prism or grating.','Spectral lines or continuum','Spectral patterns constrain atomic and radiation theories.','Instrument makers, astronomy and physics laboratories.','Calibration and line identification matter; patterns do not uniquely determine ontology.','quantum.3'],
['Particle detectors','quantum',1950,'Laboratory','detector','Particles interacting with material','Convert interaction effects into measurable electrical or visual signals.','Tracks, counts or event records','Makes interactions available through inscriptions and statistical analysis.','Large collaborations, instrumentation, computing and calibration systems.','Signals depend on detector design and reconstruction; backgrounds require careful distinction.','modern.light'],
['Echo sounding','tectonics',1950,'Measurement','echo','Sound pulse sent toward sea floor','Measure return time and infer distance from sound speed.','Bathymetric depth and terrain maps','Makes ocean-floor structure an empirical object.','Ships, survey crews, public and military funding.','Sound speed, positioning and survey coverage constrain accuracy.','tectonics.4'],
['Magnetometer','tectonics',1955,'Measurement','magnet','Local magnetic field','Record magnetic intensity along surveys; compare anomalies.','Magnetic patterns related to crust formation','Patterns support tests of seafloor spreading when combined with dating and reversal records.','Survey ships, geomagnetic laboratories, shared data.','Magnetic patterns require geological interpretation and correction for other sources.','tectonics.5'],
['Seismograph','tectonics',1900,'Measurement','seismo','Ground movement','Measure motion relative to an inertial reference and record time series.','Seismic waveforms','Seismic distributions constrain Earth structure and plate boundaries.','Networks of stations, precise clocks and shared analysis.','Inferences depend on station geometry, signal quality and models.','tectonics.7'],
['Digital computer','computing',1945,'Computation','computer','Encoded data and instructions','Apply formal operations to representations through hardware and software.','Calculated or transformed information','Enables simulation, automated proof search and large-scale analysis.','Engineering, manufacturers, programmers and institutional funding.','Representation and implementation choices delimit what is computable in practice.','computing.1'],
['Benchmark datasets','computing',1990,'Computation','table','Labeled cases or task prompts','Define measurable tasks; evaluate predictions against reference answers.','Comparative performance scores','Operationalizes appraisal criteria and coordinates research.','Data collectors, annotators, benchmark maintainers and platforms.','A score can be sensitive to leakage, task selection and excluded groups; it cannot exhaust intelligence.','computing.5'],
['GPU clusters','computing',2012,'Computation','chips','Training data and numerical model parameters','Parallelize numerical operations across accelerators.','Trained model parameters and predictions','Extends feasible model size and reconfigures institutional research capacity.','Hardware supply chains, corporations, universities, power and facilities.','Compute access is unequal; scaling does not by itself guarantee reliability or social benefit.','computing.6'],
['Rhind mathematical papyrus','egypt',-1550,'Calculation','manuscript','Practical numerical problems and worked procedures','Record examples using Egyptian number notation and computational techniques.','Reusable examples for training and calculation','Scribal exemplars reproduce practical geometry and arithmetic.','Specialist scribes and administrative education.','Surviving texts represent selective practices rather than all Egyptian knowledge.','egypt.number'],
['Cuneiform astronomical tablets','babylon',-400,'Astronomy','tablet','Recorded celestial positions and periodic observations','Inscription, tabulation and arithmetic schemes to compute celestial phenomena.','Durable records and predictions','Integrates observational continuity and mathematical calculation.','Temple and scribal communities.','Survival and interpretation of tablets are selective; predictive schemes differ from physical cosmologies.','babylon.world'],
['Counting rods','song',1100,'Calculation','rods','Written or represented numerical quantities','Arrange rods by decimal position and manipulate patterns.','Arithmetic and algebraic results','Material representations enable algorithmic calculation.','Mathematical specialists, schools, administrative settings.','The physical arrangement structures calculation; not all uses survive in textual records.','song.number'],
['Woodblock printing','song',1000,'Textual media','print','Prepared text and carved blocks','Ink relief surfaces and press or rub impressions onto paper.','Multiple physical copies','Expands possibilities for textual propagation, teaching and comparison.','Artisans, publishers, officials, religious and commercial patrons.','Access and selection remain socially structured; reproduction can propagate mistakes.','event.chinese-print'],
['Maragha observing instruments','maragha',1260,'Astronomy','quadrant','Positions of celestial bodies','Measure angles and compare records using calibrated observing instruments.','Astronomical observations and parameters','Patronage and collective measurement provide resources for model appraisal.','Observatory specialists and craft labor.','Instrumental precision does not uniquely resolve physical cosmology.','maragha.craft'],
['Maya calendrical records','maya',900,'Calculation','calendar','Numerical day counts and celestial cycles','Combine notational and calendrical schemes to track dates and cycles.','Calendar records, ritual timing and predictions','Coordinates scribal and ritual expertise with celestial observation.','Priestly and courtly scribal traditions; local variation.','Modern reconstructions draw from surviving monuments and codices; not all functions are certain.','maya.craft'],
['Inka khipu','inka',1450,'Calculation','khipu','Quantities and administrative information','Encode values and categories in cord color, placement and knot structure.','Portable administrative records','Material inscriptions organize accounting and coordination across communities.','Khipu specialists and imperial administration.','Numerical readings are relatively well established; broader encoding is an active research area.','inka.number'],
['Timbuktu astronomical manuscript','timbuktu',1550,'Textual media','manuscript','Astronomical and calendrical problems','Copy, teach and annotate calculations and rules in manuscript networks.','Transmitted specialist knowledge','Textual circulation links learned inquiry with religious and practical calendars.','Households, teachers, scribes and manuscript libraries.','Surviving manuscripts do not represent every local practice.','timbuktu.craft'],
['Kerala astronomical calculations','kerala',1500,'Calculation','plot','Astronomical parameters and geometrical problems','Use refined approximations, derivations and infinite series in specialist mathematical traditions.','Computed quantities and rationales','Mathematical methods enable improved calculations and new justification practices.','Textual teaching networks and learned specialists.','Do not infer a direct route to European calculus from similar mathematical results.','kerala.number'],
['Qing court calendar','qing',1645,'Astronomy','calendar','Earlier calendrical practices, translated mathematical tables and observations','Compile and compare systems; implement chosen calculations through court authority.','Official calendrical outputs','Connects calculation, political authority and selective circulation.','Imperial astronomical bureau and diverse specialists.','Calendar adoption does not imply wholesale acceptance of foreign natural philosophy.','event.qing-calendar']
].map(([name,ref,year,family,diagram,input,operation,output,consequence,access,limit,node],i)=>({id:'i'+i,name,ref,year,family,diagram,input,operation,output,consequence,access,limit,node}));
// Institution, region, period/anchor, model, patrons and resources, reproduction, appraisal, gatekeeping, node, sources override.
const KA_INSTITUTIONS=[
['Egyptian scribal training','egypt',-1500,'Scribal and administrative','Temple, palace and administrative resources sustain trained specialists.','Worked exemplars, copied procedures, specialist literacy and practical tasks.','Accurate calculation, recognized textual procedures and successful administration.','Access to literacy and scribal positions was socially differentiated.','egypt.method'],
['Mesopotamian temple and scribal scholarship','babylon',-400,'Scribal and administrative','Temple and court elites support long-term records and specialists.','Cuneiform training, tablet collections and scholarly families.','Comparison of observations, arithmetic relations and interpretive traditions.','Specialized literacy and institutional roles constrain access.','babylon.method'],
['Greek philosophical and mathematical schools','greek',100,'Scholarly schools','Patronage, households and sustained intellectual communities support teaching.','Argument, lectures, treatises, demonstrations and commentary.','Demonstration and competing natural-philosophical criteria.','Participation and authority varied by location, social position and school.','greek.method'],
['Abbasid translation networks','islam',850,'Patronage and translation','Caliphal and elite patronage, multilingual scholars and booksellers.','Commissioning translations, correction, copying, original treatises and commentary.','Textual accuracy plus new demonstrations and investigations.','Resources and language expertise condition access; participants were religiously and socially diverse.','event.baghdad'],
['Song court astronomy and publishing','song',1100,'Court and print','Official appointments and commercial or official publishing support production.','Calendar calculation, print reproduction and specialist teaching.','Predictive adequacy, textual competence and bureaucratic assessment.','Court appointment structures and access to publishing differ across communities.','song.world'],
['South Asian philosophical schools','india',700,'Scholarly schools','Teacher lineages, religious and court patronage support learning.','Commentaries, argument, memorization and specialized terminology.','School-specific standards of reasoning and warranted cognition.','Education and authority vary across schools, social hierarchies and language communities.','india.method'],
['Medieval Latin universities','medieval',1250,'University','Church, town, monarchy and corporate privileges sustain institutions.','Curricula, disputation, texts and degrees.','Authorized teaching, demonstration and scholastic disputation.','Degrees, gender, status and ecclesiastical authority delimit participation.','medieval.method'],
['Maragha Observatory','maragha',1259,'Observatory','Ilkhanid patronage funds construction, specialists and instruments.','Coordinated observation, tables, geometrical theory and theoretical commentary.','Precision, calculation and argument about physical plausibility.','Access depends on patronage, specialist expertise and institutional continuity.','event.observatory'],
['Maya courtly scribal communities','maya',900,'Scribal and administrative','Court and ritual institutions commission inscriptions and records.','Mathematical notation, glyphs, calendrical practices and monument production.','Specialist calendrical expertise and socially recognized ritual interpretation.','Surviving elite inscriptions do not disclose the entire distribution of knowledge.','maya.method'],
['Inka administrative knowledge networks','inka',1450,'Scribal and administrative','Imperial administration coordinates labor, roads and accounting.','Khipu records, specialist expertise and local information gathering.','Administrative reliability, coordination and verification.','Imperial incorporation shapes the distribution and authority of knowledge.','inka.method'],
['Timbuktu manuscript communities','timbuktu',1550,'Scholarly schools','Households, teachers, religious institutions and regional trade sustain libraries.','Copying, annotation, scholarly travel and teaching.','Competence in texts, legal reasoning, calculation and local scholarly authority.','Manuscript possession, training and network access vary; colonial and later disruptions shape survival.','event.timbuktu-ms'],
['Kerala mathematical traditions','kerala',1500,'Scholarly schools','Specialist patronage and teaching lineages sustain astronomical computation.','Sanskrit and Malayalam commentary, derivation and calculation.','Mathematical reasoning and reliable astronomical procedures.','Language and specialist training matter; direct institutional histories are selective.','event.kerala-ms'],
['Imperial Astronomical Bureau, Qing','qing',1645,'Court and print','Imperial command and specialist appointments resource calendar reform.','Observation, text translation, calculation and official calendar production.','Comparative calculations, political authorization and specialist authority.','Court politics, linguistic mediation and selective incorporation shape appraisal.','event.qing-calendar'],
['European courts and academies','astronomy',1600,'Patronage and translation','Court employment, instrument makers, patrons and correspondence provide resources.','Observational records, demonstration, mathematical training and published arguments.','Patronal credibility, precision and scrutiny of rival models.','Appointments, access to instruments and confessional politics vary across sites.','astronomy.4'],
['Royal Society and Philosophical Transactions','optics',1660,'Society and journal','Chartered fellowship, correspondence and printing networks.','Meetings, demonstrations, reports, editorial selection and replies.','Witnessing, experimental accounts and collective scrutiny; norms evolved.','Fellowship, money, gender and social networks shaped participation.','event.royalsoc',['Royal Society, History of the Royal Society|https://royalsociety.org/about-us/who-we-are/history/','Royal Society, History of Philosophical Transactions|https://royalsociety.org/journals/publishing-activities/publishing350/history-philosophical-transactions/','Shapin and Schaffer, Leviathan and the Air-Pump (1985).']],
['Laboratories and pharmacies','chemistry',1700,'Laboratory','Trade, medical practice, workshops, academies and patrons maintain materials.','Recipes, procedures and practical training.','Successful transformations, reproducibility and later quantitative accounting.','Material resources, apprenticeship, gendered labor and occupational hierarchy affect participation.','chemistry.0'],
['Academies and textbooks','chemistry',1787,'Society and journal','Academies, publishing and teaching institutions coordinate specialist work.','Chemical nomenclature, experiments, textbooks and translations.','Compositional coherence and measurement alongside editorial and educational criteria.','Control over nomenclature and curriculum shapes legitimacy.','chemistry.4'],
['Natural history museums','evolution',1800,'Museum and collection','States, collectors, donors and colonial expeditions build collections.','Specimen preservation, labels, classifications and comparison.','Provenance, identification and expert comparison.','Collecting often involves unequal relations, and the labor of local assistants can be obscured.','evolution.0'],
['Genetics laboratories','evolution',1930,'Laboratory','Universities, foundations, research stations and model organisms support work.','Breeding experiments, statistical analysis, research appointments and laboratory journals.','Reproducible crosses, genetic models and comparison of populations.','Training and access to laboratory lines condition which problems can be pursued.','evolution.6'],
['Public health boards','germs',1850,'State research','Municipal and state funds support records and sanitation.','Population data, inspections, infrastructure and public communication.','Health outcomes and observational evidence, alongside political decisions.','Unequal citizenship, housing and authority influence interventions and records.','germs.0'],
['Pasteur Institute','germs',1888,'Laboratory','Philanthropy, institutional funding and public health demand organize research.','Laboratory training, cultures, experiments and vaccine research.','Experimental results, clinical outcomes and specialist publication.','Laboratory infrastructure and colonial relationships shape circulation and power.','germs.6',['Michael Worboys, Spreading Germs (2000).','Bruno Latour, The Pasteurization of France (1988).']],
['Engineering schools','thermo',1824,'University','Industrial, military and state needs support mathematical and practical education.','Technical designs, tests, worked mathematical problems and standardized units.','Performance, efficiency, systematic reasoning and experiment.','Professional accreditation and equipment access define roles.','thermo.0'],
['Physics laboratories','thermo',1870,'Laboratory','Universities and specialized research funding resource precision measurements.','Standardized apparatus, trained researchers, replication and publication.','Measurement reliability and mathematical fit.','Professionalization creates new career paths and gatekeeping standards.','event.researchlab'],
['Göttingen and Copenhagen institutes','quantum',1925,'University','Research appointments, fellowships and international mobility sustain specialist training.','Seminars, correspondence, collaboration and mathematical argument.','Predictions, formal consistency and theoretical criticism.','Access to institutions, migration and political upheavals shape participation.','quantum.6'],
['Solvay conferences','quantum',1927,'Society and journal','Philanthropic support organizes invited international meetings.','Papers, oral debate and personal exchanges.','Specialist critique and negotiation of unresolved problems.','Invitation, prestige, gender and international politics condition attendance.','quantum.6'],
['Oceanographic research institutes','tectonics',1950,'State research','Ships, state and military funding, scientific organizations and engineers.','Bathymetric surveys, magnetic profiles, maps, datasets and collaboration.','Joint scrutiny of independent geophysical measurements.','Ship time, classified data, technical expertise and credit shape scientific work.','tectonics.4'],
['International geophysical programmes','tectonics',1957,'Large collaboration','National agencies, international agreements and coordinated observations.','Shared standards, cross-site records and global data exchange.','Comparability, triangulation and cross-disciplinary synthesis.','National capacity and geopolitical relationships affect participation.','tectonics.7'],
['CERN','quantum',1954,'Large collaboration','International member-state resources, engineering and scientific facilities.','Teams design accelerators and detectors, share data and develop protocols.','Formal calibration, statistical tests, reproducibility and collaboration governance.','Funding, access to infrastructures and authorship arrangements shape scientific work.','event.bigscience',['CERN, Our history|https://home.cern/about/who-we-are/our-history','Galison, Image and Logic (1997).']],
['University AI laboratories','computing',1956,'University','Grants, research contracts, university training and computational facilities.','Research projects, software, demonstrations, papers and graduate students.','Benchmarks, formal results, reproducibility and research-community criticism.','Funding priorities and compute availability shape which approaches have resources.','computing.3'],
['Industrial AI labs and cloud platforms','computing',2020,'Industry and platform','Corporate capital, hardware, data, infrastructure and labor.','Model training, deployment, product feedback, publications and internal evaluations.','Performance measures, business objectives, safety assessments and external scrutiny.','Proprietary resources, intellectual property, compute concentration and platform control affect access.','computing.7']
].map(([name,ref,year,model,resources,reproduction,appraisal,authority,node,sources],i)=>({id:'s'+i,name,ref,year,model,resources,reproduction,appraisal,authority,node,sources:sources||KA_READING[ref]}));
// Geographical nodes use representative coordinates; lines depict circulation, not reconstructed itineraries.
const KA_PLACES={
 alex:['Alexandria',31.2,29.9],bab:['Babylonia',32.5,44.4],bag:['Baghdad',33.3,44.4],mar:['Maragha',37.4,46.2],toledo:['Toledo',39.86,-4.03],cord:['Córdoba',37.88,-4.78],
 paris:['Paris',48.86,2.35],lon:['London',51.51,-0.13],rome:['Rome',41.9,12.5],prague:['Prague',50.1,14.4],fra:['German-speaking Europe',50.1,9.2],
 tim:['Timbuktu',16.77,-3],fez:['Fez',34.04,-5],cai:['Cairo',30.04,31.24],india:['Northern India',25.6,83],ker:['Kerala',10.5,76.2],
 hang:['Hangzhou',30.3,120.15],bei:['Beijing',39.9,116.4],maya:['Maya lowlands',17.2,-89.6],cus:['Cusco',-13.5,-71.97],quito:['Quito',-0.18,-78.47],
 gal:['Galápagos',-0.75,-90.3],br:['Brazilian Atlantic coast',-12.97,-38.5],sing:['Maritime Southeast Asia',1.3,103.8],
 cph:['Copenhagen',55.68,12.57],gott:['Göttingen',51.53,9.94],geneva:['Geneva',46.2,6.15],bos:['Boston / Cambridge',42.37,-71.1],
 newy:['New York',40.71,-74],cal:['California',37.4,-122.1],jp:['Japan',35.7,139.7],del:['South Asia (public health)',28.61,77.2],
 mex:['Central Mexico',19.43,-99.13],lis:['Lisbon',38.72,-9.14],amst:['Amsterdam',52.37,4.9],sid:['Sydney',-33.9,151.2],sa:['Cape region',-33.9,18.4]
};
// name, origin, destination, start, end, type, ref, circulating object, mediation, transformation/authority, caution, node, close reading.
const KA_ROUTES=[
['Babylonian astronomy in the Hellenistic world','bab','alex',-300,150,'Translation & mathematics','astronomy','Observational records, periods and sexagesimal calculations.','Scholarly encounters and incorporation into Hellenistic mathematical astronomy.','Numerical techniques served a different geometrical explanatory tradition.','Representative centers; no single route or all-text transmission is established.','astronomy.0','Otto Neugebauer, A History of Ancient Mathematical Astronomy (1975).'],
['Greek astronomical translations into Arabic','alex','bag',750,950,'Translation & mathematics','islam','Greek astronomical, mathematical and medical texts.','Multilingual translators, libraries, patrons and subsequent scholarly debate.','Translation generated new terminology, commentary and original inquiry.','Endpoint is a representative scholarly center, not one direct manuscript journey.','event.baghdad','Dimitri Gutas, Greek Thought, Arabic Culture (1998).'],
['Indian mathematical and astronomical resources in Abbasid scholarship','india','bag',775,900,'Translation & mathematics','india','Indian reckoning and astronomical computational materials.','Arabic adaptations of Indian astronomical and numerical practices.','Place-value calculation and astronomy entered new computational and teaching contexts.','Different works and transmission histories should not be conflated.','islam.number','Kim Plofker, Mathematics in India (2009).'],
['Arabic-to-Latin translation networks','bag','toledo',1100,1250,'Translation & mathematics','medieval','Arabic translations, commentaries and original astronomy, medicine, optics and philosophy.','Iberian translators and multilingual intermediary communities; networks extended beyond these cities.','Works entered new educational institutions with new terminology and questions.','The line summarizes multi-stage circulation, not a Baghdad–Toledo itinerary.','event.toledo','Charles Burnett, The Coherence of the Arabic-Latin Translation Program in Toledo (2001).'],
['Latin astronomy and university learning','toledo','paris',1150,1350,'Translation & mathematics','medieval','Translated works of astronomy and natural philosophy.','Manuscript copying and Latin curricula.','Questions of physical explanation and theological interpretation develop in university settings.','Representative sites, not an assertion about every text.','medieval.method','Edward Grant, The Foundations of Modern Science in the Middle Ages (1996).'],
['Islamicate observatory scholarship','bag','mar',1200,1400,'Institutions & correspondence','maragha','Astronomical problems, tables, instruments and scholarly personnel.','Patronage, specialist travel, teaching and observation networks.','Mathematical reconstruction and precision research take new institutional forms.','No claim that all Maragha approaches derive from Baghdad alone.','event.observatory','George Saliba, Islamic Science and the Making of the European Renaissance (2007).'],
['North and West African manuscript learning','fez','tim',1400,1800,'Manuscripts & education','timbuktu','Scholarly study of law, astronomy, arithmetic and religious texts.','Scholarly travel, trade, manuscript copying and teaching across Saharan networks.','Texts gain local pedagogical and practical uses.','Broad network link; individual manuscript provenance must be separately studied.','event.timbuktu-ms','Library of Congress, Ancient Manuscripts from the Desert Libraries of Timbuktu|https://www.loc.gov/exhibits/mali/mali-exhibit.html'],
['Kerala mathematical commentaries','india','ker',1350,1650,'Manuscripts & education','kerala','Indian astronomical calculation and mathematical commentary.','Textual lineages and specialist teaching in regional traditions.','Refined series, approximations and detailed rationales develop locally.','Geographical centers are schematic; direction denotes broad inheritance rather than identified travel.','event.kerala-ms','Kim Plofker, Mathematics in India (2009).'],
['Jesuit and Chinese mathematical translation','rome','bei',1580,1700,'Translation & mathematics','qing','Mathematics, astronomy, calendrical techniques and technical texts.','Mission networks, Chinese collaborators and Ming/Qing patronage through intermediate routes.','Selective calculation and court implementation; political authority shapes reception.','No wholesale transmission of European epistemology is assumed.','event.qing-calendar','Catherine Jami, “European Science in China” or “Western Learning”? (2006)|https://www.cambridge.org/core/services/aop-cambridge-core/content/view/01EDBF839042913854EAA32ED358CD23/S0269889700003513a.pdf/european-science-in-china-or-western-learning-representations-of-cross-cultural-transmission-1600-1800.pdf'],
['Andean administrative knowledge','cus','quito',1450,1532,'Material & administrative','inka','Khipu records, administrative communication and practical knowledge.','Imperial roads, specialist labor and incorporation of regional communities.','Recordkeeping coordinates unequal political and material relationships.','Representative administrative axis, not a claim that every khipu traveled along it.','inka.number','Terence D’Altroy, The Incas (2014).'],
['Mesoamerican calendrical comparison','maya','mex',500,1500,'Parallel comparison','maya','Distinct Mesoamerican systems of calendrical notation and ritual coordination.','Comparative study of surviving records; complex historical contacts require separate evidence.','Similar calendrical problems do not establish a single common mosaic.','Undirected comparison only; no specific route of influence asserted.','maya.craft','Anthony Aveni, Skywatchers (2001).'],
['European astronomical observations and correspondence','prague','fra',1600,1630,'Institutions & correspondence','astronomy','Tychonic observational records and Keplerian mathematical analysis.','Court appointments, personal collaboration and publication.','Observational precision supports a reorganization of planetary theory.','The line is a network anchor rather than a geographic account of all work.','astronomy.5','Kepler, Astronomia nova (1609).'],
['Print and natural-philosophical correspondence','lon','paris',1660,1750,'Institutions & correspondence','optics','Experimental reports, optical arguments, books and letters.','Societies, journals, publishers and multilingual scholarly contacts.','New publishing genres make claims portable and open to specialist critique.','Institutional histories vary and not all communication is direct.','event.royalsoc','Royal Society, History of the Royal Society|https://royalsociety.org/about-us/who-we-are/history/'],
['Circulation of gas chemistry','lon','paris',1750,1800,'Material & administrative','chemistry','Experiments, gas samples, devices and chemical arguments.','Correspondence, travel, demonstrations and printed reports.','Different frameworks interpret gases differently; nomenclature coordinates new practices.','Multiple participants contributed across Europe.','chemistry.3','William H. Brock, The Fontana History of Chemistry (1992).'],
['Specimen movement and imperial collecting','gal','lon',1830,1860,'Colonial & unequal exchange','evolution','Natural history specimens, observations and records.','Expeditions, collection, classification and transport to European institutions.','Geographic variation becomes comparable while local knowledge and labor can be marginalized.','A broad example, not a complete itinerary or claim of one-way intellectual production.','evolution.3','Darwin, Journal of Researches (1839); Janet Browne, Charles Darwin: Voyaging (1995).'],
['Wallace and Malay Archipelago observations','sing','lon',1854,1862,'Colonial & unequal exchange','evolution','Specimens, field observations and evolutionary arguments.','Field labor, collecting, correspondence and publication in British scientific networks.','Biogeographical comparisons and independent articulation of selection.','The map simplifies extensive travel and unequal collecting relations.','evolution.3','Alfred Russel Wallace, The Malay Archipelago (1869).'],
['Laboratory medicine and colonial public health','paris','sa',1880,1930,'Colonial & unequal exchange','germs','Microbial investigations, diagnostic techniques and public health practices.','International medical training and colonial administrations; diverse local actors.','Techniques adapt to local problems while governance and access remain unequal.','Illustrative axis of a broad institutional field, not one named transfer to Cape Town.','germs.6','Warwick Anderson, Colonial Pathologies (2006); Michael Worboys, Spreading Germs (2000).'],
['Bacteriology and public health in South Asia','del','lon',1890,1930,'Colonial & unequal exchange','germs','Medical records, disease research and laboratory methods.','Colonial medical service, local practitioners, institutions and metropolitan publications.','Colonial governance shapes appraisal and public health priorities; knowledge is also produced locally.','Line indicates exchange within unequal networks, not a specific journey.','germs.6','David Arnold, Colonizing the Body (1993).'],
['Quantum research networks','gott','cph',1920,1935,'Institutions & correspondence','quantum','Matrix mechanics, wave mechanics and interpretive debates.','Seminars, visits, correspondence and international fellowships.','Different formal and philosophical approaches co-develop.','Representative centers in a much wider international network.','quantum.6','Max Jammer, The Conceptual Development of Quantum Mechanics (1966).'],
['Scientific migration and quantum physics','fra','bos',1933,1945,'Institutions & correspondence','quantum','Researchers, theories, teaching and experimental expertise.','Forced migration and institutional recruitment during persecution and war.','Research capacities shift across institutions, with unequal consequences for displaced researchers.','Representative regional link, not one individual migration history.','quantum.7','David C. Cassidy, Beyond Uncertainty (2009); historical reading pathway.'],
['Global marine geophysics','newy','sid',1957,1970,'Institutions & correspondence','tectonics','Oceanographic and geophysical observations, magnetic and seismic records.','International surveys, programs, journals and data sharing.','Independent observations combine into plate tectonic models.','Illustrative relation between research regions, not proof of a bilateral collaboration.','tectonics.7','USGS, This Dynamic Earth: Developing the Theory|https://pubs.usgs.gov/gip/dynamic/developing.html'],
['Networked collaboration and the Web','geneva','bos',1990,2000,'Digital & infrastructure','computing','Open Web protocols and research communication.','CERN development, standards communities and university networks.','Digital publication and exchange expand across institutions.','Representative nodes of a distributed infrastructure.','event.digital','CERN, The birth of the Web|https://home.cern/science/computing/birth-web'],
['Computing research and hardware networks','cal','jp',1980,2025,'Digital & infrastructure','computing','Semiconductors, computing architectures and research tools.','Industrial supply chains, conferences, firms and university research.','Hardware resources shape feasible problems and concentrate infrastructure.','Illustrative network axis, not a quantified trade flow.','computing.6','Paul Ceruzzi, A History of Modern Computing (2003); research pathway for computing infrastructure.'],
['Independent high-level mathematical comparison','ker','lon',1500,1700,'Parallel comparison','kerala','Series and approximation in independent mathematical traditions.','Compare documented mathematical works without an established transmission chain.','Similar problems generate different methods, purposes and institutional roles.','Undirected comparison; no Kerala-to-Europe transmission claim.','kerala.number','Kim Plofker, Mathematics in India (2009).'],
['Earlier East Asian and European printing','hang','fra',1040,1450,'Parallel comparison','song','Textual reproduction using distinct print technologies.','Comparison of historical practices in different regional settings.','Printing can transform circulation under distinct social and material conditions.','Undirected comparison, not a demonstrated transmission direction.','event.chinese-print','Tsien Tsuen-Hsuin, Paper and Printing (1985); Adrian Johns, The Nature of the Book (1998).']
].map(([name,a,b,start,end,type,ref,object,mediation,change,caution,node,source],i)=>({id:'r'+i,name,a,b,start,end,type,ref,object,mediation,change,caution,node,source}));
const KA_PERSON_NODES={astronomy:['astronomy.0','astronomy.2','astronomy.3','astronomy.4','astronomy.5','astronomy.6','astronomy.7'],chemistry:['chemistry.1','chemistry.2','chemistry.3','chemistry.4','chemistry.5'],evolution:['evolution.2','evolution.3','evolution.3','evolution.4','evolution.6','evolution.7'],germs:['germs.2','germs.3','germs.4','germs.5'],thermo:['thermo.1','thermo.2','thermo.3','thermo.4','thermo.5'],quantum:['quantum.1','quantum.2','quantum.3','quantum.4','quantum.5','quantum.6'],tectonics:['tectonics.2','tectonics.3','tectonics.6','tectonics.4','tectonics.5','tectonics.5'],computing:['computing.1','computing.2','computing.3','computing.4','computing.6']};
const KA_PEOPLE=CASES.flatMap(c=>c.people.map(([name,bio],i)=>({name,bio,ref:c.id,node:KA_PERSON_NODES[c.id][i],region:TRN[KA_PERSON_NODES[c.id][i]].region,sources:c.sources})));
const KA_GLOBAL_PEOPLE=[
['Euclid','greek','greek.number','Mediterranean','The Elements organizes geometrical propositions through definitions, assumptions and proof. Its long reception across languages should be distinguished from a single unchanged method of mathematics.','Euclid, Elements; Reviel Netz, The Shaping of Deduction in Greek Mathematics (1999).'],
['Aristotle','greek','greek.matter','Mediterranean','Accounts of substance, change, causes and demonstration organized several later natural-philosophical traditions. Medieval readers translated and contested his works in different settings.','Aristotle, Physics and Posterior Analytics; G. E. R. Lloyd, Early Greek Science (1970).'],
['Galen','greek','greek.health','Mediterranean','Galen’s extensive medical writing connected anatomy, bodily functions and therapeutic reasoning. Greek, Arabic and Latin commentators reworked his authority over centuries.','Galen, On the Natural Faculties; Peter Pormann and Emilie Savage-Smith, Medieval Islamic Medicine (2007).'],
['Hunayn ibn Ishaq','islam','event.baghdad','Islamicate world','A physician and translator who helped make Greek medical and philosophical writings available in Syriac and Arabic. Translation involved assessment of manuscripts and creation of technical terminology.','Dimitri Gutas, Greek Thought, Arabic Culture (1998).'],
['Muhammad ibn Musa al-Khwarizmi','islam','islam.number','Islamicate world','His mathematical writing systematized algebraic procedures and discussed mathematical calculation within Abbasid scholarly settings. Later Latin translations circulated aspects of Arabic mathematical learning.','Al-Khwarizmi, Compendious Book on Calculation by Completion and Balancing; Kim Plofker, Mathematics in India (2009).'],
['Ibn al-Haytham','optics','event.alhazen','Islamicate world','Developed an account of light and visual perception combining geometrical analysis, physical reasoning and controlled investigation. Translations of his optics became major resources for Latin perspectivism.','Oxford Research Encyclopedia, Medieval Optics|https://academic.oup.com/reference/62384/reference-article-abstract/555071681'],
['Ibn Sina (Avicenna)','islam','islam.health','Islamicate world','Produced wide-ranging philosophical and medical syntheses, including the Canon of Medicine, which became a resource for subsequent commentary and teaching in diverse Arabic and Latin communities.','Peter Pormann and Emilie Savage-Smith, Medieval Islamic Medicine (2007).'],
['Ibn Rushd (Averroes)','islam','islam.matter','Islamicate world','Commentaries on Aristotle helped sustain debates about philosophy, natural inquiry and theology. Latin reception and Islamic reception developed through different intellectual contexts.','Ahmad Dallal, Islam, Science, and the Challenge of History (2010).'],
['Muayyad al-Din al-Urdi','maragha','astronomy.2','Islamicate world','Worked at Maragha and developed geometrical alternatives within mathematical astronomy. His instruments and models illuminate the links connecting material inquiry and theoretical criticism.','George Saliba, Islamic Science and the Making of the European Renaissance (2007).'],
['Ibn al-Shatir','maragha','maragha.world','Islamicate world','Developed planetary constructions in fourteenth-century Damascus that reworked Ptolemaic devices. Mathematical similarities to some later European constructions do not alone establish a direct transmission route.','George Saliba, Islamic Science and the Making of the European Renaissance (2007).'],
['Roger Bacon','medieval','event.perspectiva','Europe','Developed Latin perspectivist optical inquiry using translated Arabic and earlier geometrical resources, within a distinctive program of religious and philosophical study.','Oxford Research Encyclopedia, Medieval Optics|https://academic.oup.com/reference/62384/reference-article-abstract/555071681'],
['Witelo','medieval','event.perspectiva','Europe','His Perspectiva developed an influential optical synthesis, including Latin access to work by Ibn al-Haytham. The later optical tradition reworked these problems and methods.','Oxford Research Encyclopedia, Medieval Optics|https://academic.oup.com/reference/62384/reference-article-abstract/555071681'],
['Christiaan Huygens','optics','event.huygens','Europe','Developed a wavefront construction for light propagation using mathematical reasoning about reflection and refraction. Wave accounts changed substantially during their later development.','Huygens, Traité de la lumière (1690).'],
['Thomas Young','optics','event.young','Europe','Developed interference reasoning in optics, providing new explanatory resources for wave accounts. His work formed part of a broader debate over light and experimental evidence.','Young, On the Theory of Light and Colours (1802).'],
['Augustin-Jean Fresnel','optics','event.fresnel','Europe','Developed quantitative wave explanations of diffraction and polarization, connecting geometrical description with new experimental expectations.','Fresnel, Mémoire sur la diffraction de la lumière (1818).'],
['Aryabhata','india','india.world','South Asia','The Aryabhatiya presents mathematical and astronomical techniques, including computations and accounts of celestial motions. Its reception was shaped through commentary and distinct astronomical schools.','Kim Plofker, Mathematics in India (2009).'],
['Brahmagupta','india','india.number','South Asia','His mathematical and astronomical works developed computational rules for quantities and equations. Indian astronomical and mathematical resources circulated through subsequent textual and translation networks.','Kim Plofker, Mathematics in India (2009).'],
['Madhava of Sangamagrama','kerala','kerala.number','South Asia','Associated with Kerala mathematical and astronomical developments including series expansions. Later works preserve and develop results attributed to him; exact individual attributions require textual scrutiny.','Kim Plofker, Mathematics in India (2009).'],
['Jyeshthadeva','kerala','event.kerala-ms','South Asia','The Malayalam Yuktibhasha provides mathematical rationales for astronomical calculation and series results, illuminating a local tradition of derivation and transmission.','K. V. Sarma et al., Ganita-Yukti-Bhasa (2008).'],
['Dignaga','india','india.method','South Asia','An influential Buddhist epistemologist who developed accounts of valid cognition, perception and inference. The resulting arguments were pursued and contested across philosophical schools.','Stanford Encyclopedia of Philosophy, Epistemology in Classical Indian Philosophy|https://plato.stanford.edu/archives/fall2024/entries/epistemology-india/'],
['Dharmakirti','india','india.method','South Asia','Further elaborated Buddhist epistemology and logical reasoning within a tradition associated with Dignaga. Reception extended across Sanskrit and Tibetan scholarly worlds.','Stanford Encyclopedia of Philosophy, Epistemology in Classical Indian Philosophy|https://plato.stanford.edu/archives/fall2024/entries/epistemology-india/'],
['Gangesa','india','india.method','South Asia','The Tattvacintamani provided foundational resources for Navya-Nyāya’s technically precise study of knowledge and reasoning, extending earlier Nyāya inquiry.','Stanford Encyclopedia of Philosophy, Analytic Philosophy in Early Modern India|https://plato.stanford.edu/entries/early-modern-india/'],
['Zhang Heng','song','song.world','East Asia','A Han-period scholar associated with mathematical astronomy, cosmological writing and instruments. His work predates the Song mosaic and is linked here as a related earlier Chinese scholarly tradition.','Joseph Needham, Science and Civilisation in China, Vol. 3 (1959).'],
['Shen Kuo','song','song.earth','East Asia','His Dream Pool Essays record diverse investigations of astronomy, landscape, instruments and technical practices, including an account of Bi Sheng’s movable type.','Joseph Needham, Science and Civilisation in China, Vol. 3 (1959).'],
['Bi Sheng','song','event.chinese-print','East Asia','Associated with an early movable-type process documented by Shen Kuo. The recording of the technique exemplifies relations between artisans, material practice and scholarly writing.','Tsien Tsuen-Hsuin, Paper and Printing (1985).'],
['Xu Guangqi','qing','event.qing-calendar','East Asia','Worked with Jesuit collaborators on mathematical translation and supervised aspects of late Ming calendrical reform. His work illustrates selective incorporation into Chinese court scholarship.','Catherine Jami, “European Science in China” or “Western Learning”? (2006)|https://www.cambridge.org/core/services/aop-cambridge-core/content/view/01EDBF839042913854EAA32ED358CD23/S0269889700003513a.pdf/european-science-in-china-or-western-learning-representations-of-cross-cultural-transmission-1600-1800.pdf'],
['Matteo Ricci','qing','qing.number','Europe · East Asia','Participated with Chinese collaborators in mathematical translation, including Euclidean materials translated with Xu Guangqi. Mathematical knowledge circulated through religious, diplomatic and learned networks.','Benjamin Elman, On Their Own Terms (2005).'],
['Johann Adam Schall von Bell','qing','event.qing-calendar','East Asia','A Jesuit specialist associated with late Ming and early Qing calendrical work within court institutions. Adoption of calendar methods was selective and politically mediated.','Benjamin Elman, On Their Own Terms (2005).'],
['Ahmad Baba al-Timbukti','timbuktu','timbuktu.language','West Africa','A jurist and scholar whose writings and scholarly connections exemplify West African manuscript learning and legal-intellectual networks. This is a link to scholarly institutions, not an attribution of astronomical discoveries.','Shamil Jeppie and Souleymane Bachir Diagne, The Meanings of Timbuktu (2008).'],
['Maya scribal communities','maya','maya.method','Mesoamerica','Specialist scribes and calendar experts preserved and developed calendrical and numerical knowledge through inscriptions and codices. Many individual practitioners are not identified here from surviving records.','Anthony Aveni, Skywatchers (2001).'],
['Inka khipu specialists','inka','inka.method','Andes','Experts in knotted-cord inscriptions organized administrative records and practical verification within political and material networks. Many individual practitioners are not named in surviving sources.','Gary Urton, Signs of the Inka Khipu (2003).'],
['Egyptian scribal communities','egypt','egypt.method','North Africa','Specialist scribes transmitted practical calculation and geometry through worked examples and recordkeeping. The surviving texts only reveal part of the historical distribution of expertise.','Annette Imhausen, Mathematics in Ancient Egypt (2016).'],
['Mesopotamian astronomical scribes','babylon','babylon.method','West Asia','Specialists maintained records and developed mathematical techniques of celestial prediction across long institutional traditions. Individual names and local settings vary across tablet archives.','Francesca Rochberg, The Heavenly Writing (2004).'],
['Henry Oldenburg','optics','event.royalsoc','Europe','His editorial and correspondence work helped organize the Philosophical Transactions as a means of sharing natural-philosophical reports across scholarly communities.','Royal Society, History of Philosophical Transactions|https://royalsociety.org/journals/publishing-activities/publishing350/history-philosophical-transactions/'],
['Tim Berners-Lee','computing','event.digital','Global','Developed Web technologies at CERN as a means for networked information exchange; their later circulation depended on open standards and many institutional actors.','CERN, The birth of the Web|https://home.cern/science/computing/birth-web']
];
for(let [name,ref,node,region,bio,source] of KA_GLOBAL_PEOPLE)KA_PEOPLE.push({name,ref,node,region,bio,sources:[source]});
for(const [name,approach,bio] of PHILOSOPHIES)if(!KA_PEOPLE.some(p=>p.name===name))KA_PEOPLE.push({name,ref:'philosophies',region:'Philosophy and sociology of science',node:null,bio,approach,sources:[]});
KA_PEOPLE.forEach((p,i)=>p.id='p'+i);
const KA_PNAME=Object.fromEntries(KA_PEOPLE.map(p=>[p.name,p.id]));
// Typed relations carry specific support rather than infer a complete personal network from co-membership.
const KA_PERSON_EDGES=[
['Euclid','Ibn al-Haytham','Textual inheritance','Euclidean geometrical optics was among earlier mathematical resources reworked in Arabic optics.','optics'],
['Claudius Ptolemy','Ibn al-Haytham','Textual inheritance','Ptolemaic optical geometries were resources for criticism and reconstruction.','optics'],
['Ibn al-Haytham','Roger Bacon','Translation & reading','Latin access to the Book of Optics informed Bacon’s perspectivist optical inquiry.','optics'],
['Ibn al-Haytham','Witelo','Translation & reading','Witelo’s optical synthesis developed material available through Latin Ibn al-Haytham.','optics'],
['Witelo','Johannes Kepler','Textual inheritance','Kepler’s 1604 Ad Vitellionem paralipomena explicitly engages and reorganizes inherited optical inquiry.','optics'],
['Ibn al-Haytham','Johannes Kepler','Intellectual development','The Latin perspectivist tradition mediates earlier optical problems; this is a historical lineage, not personal contact.','optics'],
['Galen','Hunayn ibn Ishaq','Translation & reading','Hunayn’s Greek/Syriac/Arabic translation enterprise included Galenic works.','islam'],
['Galen','Ibn Sina (Avicenna)','Textual inheritance','The Canon engages a broader medical tradition in which Galenic medical works were central.','islam'],
['Aristotle','Ibn Rushd (Averroes)','Translation & reading','Ibn Rushd composed commentaries on Aristotle’s philosophical works.','islam'],
['Aristotle','Ibn Sina (Avicenna)','Textual inheritance','Arabic Aristotelian and other philosophical resources shaped Avicenna’s distinct metaphysics and natural philosophy.','islam'],
['Claudius Ptolemy','Nasir al-Din al-Tusi','Critique & revision','Maragha scholars developed geometrical alternatives to parts of Ptolemaic astronomical models.','maragha'],
['Nasir al-Din al-Tusi','Muayyad al-Din al-Urdi','Collaboration','Both worked within the Maragha observatory research program.','maragha'],
['Nasir al-Din al-Tusi','Ibn al-Shatir','Intellectual development','Later Islamicate modeling reworked devices and astronomical problems within a broad mathematical tradition.','maragha'],
['Ibn al-Shatir','Nicolaus Copernicus','Parallel comparison','Some planetary constructions have striking geometrical similarities; a direct transmission path is not asserted.','maragha'],
['Claudius Ptolemy','Nicolaus Copernicus','Critique & revision','Copernicus reworks the planetary order while retaining many geometrical resources of earlier astronomy.','astronomy'],
['Nicolaus Copernicus','Tycho Brahe','Rivalry & alternative','Tycho proposed a configuration preserving stationary Earth while other planets orbited the Sun.','astronomy'],
['Tycho Brahe','Johannes Kepler','Collaboration','Kepler worked with Tycho and used his Mars observations in the development of elliptical orbits.','astronomy'],
['Nicolaus Copernicus','Galileo Galilei','Intellectual development','Galileo defended a moving Earth and interpreted telescopic evidence in debates following Copernicus.','astronomy'],
['Johannes Kepler','Isaac Newton','Intellectual development','Newton linked Keplerian orbital regularities with laws of motion and universal gravitation.','astronomy'],
['Galileo Galilei','Isaac Newton','Intellectual development','Galilean terrestrial-motion research formed part of the intellectual context for Newtonian mechanics.','astronomy'],
['Isaac Newton','Christiaan Huygens','Rivalry & alternative','Corpuscular and wave approaches developed rival accounts of light; no simplistic one-to-one refutation is implied.','optics'],
['Christiaan Huygens','Thomas Young','Intellectual development','Young’s wave reasoning extended the wave tradition through interference.','optics'],
['Thomas Young','Augustin-Jean Fresnel','Intellectual development','Interference and diffraction work developed quantitative wave explanations.','optics'],
['Augustin-Jean Fresnel','James Clerk Maxwell','Intellectual development','Electromagnetic field theory reframed the physical character of optical waves.','optics'],
['Georg Ernst Stahl','Joseph Priestley','Textual inheritance','Priestley interpreted many gas discoveries in a phlogiston framework associated with Stahl’s earlier chemistry.','chemistry'],
['Joseph Priestley','Antoine Lavoisier','Rivalry & alternative','Isolated gases were interpreted within rival combustion theories.','chemistry'],
['Marie-Anne Paulze Lavoisier','Antoine Lavoisier','Collaboration','Translation, illustration and other research-related labor supported publication and circulation of chemical work.','chemistry'],
['Antoine Lavoisier','John Dalton','Intellectual development','Compositional and quantitative chemistry furnished resources for Dalton’s atomic account.','chemistry'],
['Jean-Baptiste Lamarck','Charles Darwin','Rivalry & alternative','Alternative historical accounts of species change differed in mechanisms, despite overlapping questions.','evolution'],
['Charles Darwin','Alfred Russel Wallace','Parallel discovery','Darwin and Wallace independently articulated natural selection; correspondence led to joint presentation in 1858.','evolution'],
['Gregor Mendel','Ronald Fisher','Intellectual development','Fisher’s mathematical work connected particulate inheritance with continuous variation.','evolution'],
['Charles Darwin','Ronald Fisher','Intellectual development','Population genetics incorporates selection in mathematically elaborated models.','evolution'],
['Ronald Fisher','Theodosius Dobzhansky','Intellectual development','Population-genetic reasoning provided resources integrated into evolutionary synthesis research.','evolution'],
['Louis Pasteur','Joseph Lister','Intellectual development','Lister adapted microbial reasoning to investigate surgical antisepsis.','germs'],
['Louis Pasteur','Robert Koch','Rivalry & alternative','Distinct research programs and international rivalry developed microbial experimentation and bacteriology.','germs'],
['John Snow','Robert Koch','Parallel comparison','Population exposure investigation and bacteriological isolation supplied complementary forms of evidence; no direct personal collaboration is claimed.','germs'],
['Sadi Carnot','Rudolf Clausius','Critique & revision','Carnot’s engine analysis was recast through thermodynamic theory without caloric as a conserved substance.','thermo'],
['James Prescott Joule','Rudolf Clausius','Intellectual development','Mechanical equivalence contributed to the formulation of the thermodynamic conservation framework.','thermo'],
['James Clerk Maxwell','Ludwig Boltzmann','Intellectual development','Statistical accounts of molecular motion developed through kinetic theory and probability.','thermo'],
['Max Planck','Albert Einstein','Critique & revision','Einstein developed light-quanta reasoning beyond Planck’s initial radiation calculation.','quantum'],
['Niels Bohr','Werner Heisenberg','Collaboration','Heisenberg worked within research networks around Bohr as quantum mechanics developed.','quantum'],
['Werner Heisenberg','Max Born','Collaboration','Born and Jordan developed mathematical matrix mechanics building on Heisenberg’s 1925 proposal.','quantum'],
['Erwin Schrödinger','Werner Heisenberg','Rivalry & alternative','Wave and matrix mechanics offered different mathematical representations, later related formally.','quantum'],
['Albert Einstein','Niels Bohr','Rivalry & alternative','Interpretation and completeness of quantum mechanics became subjects of sustained debate.','quantum'],
['Alfred Wegener','Arthur Holmes','Intellectual development','Convection reasoning offered potential mechanisms for continental mobility.','tectonics'],
['Alfred Wegener','Harry Hess','Intellectual development','Seafloor spreading revisited mobility with a different account of oceanic crust.','tectonics'],
['Marie Tharp','Harry Hess','Evidence & resources','Oceanographic mapping supplied evidence for the sea-floor structures that spreading hypotheses sought to explain.','tectonics'],
['Frederick Vine','Drummond Matthews','Collaboration','Jointly published on magnetic anomalies over oceanic ridges in 1963.','tectonics'],
['Harry Hess','Frederick Vine','Evidence & resources','Magnetic patterns became interpretable through seafloor-spreading models.','tectonics'],
['Alan Turing','John McCarthy','Intellectual development','Mathematical computability and discussions of machine intelligence formed part of a broader background to later AI research.','computing'],
['John McCarthy','Frank Rosenblatt','Rivalry & alternative','Symbolic and connectionist research developed distinct methods of representing computation and learning.','computing'],
['Frank Rosenblatt','Geoffrey Hinton','Intellectual development','Later neural-network research reworked a broad tradition of trainable computational systems.','computing'],
['Aryabhata','Brahmagupta','Critique & revision','Later Indian astronomical works critically engaged earlier astronomical calculation, including positions associated with Aryabhata.','kerala'],
['Madhava of Sangamagrama','Jyeshthadeva','Textual inheritance','Later Kerala works elaborate mathematical results attributed to Madhava, including detailed rationales.','kerala'],
['Dignaga','Dharmakirti','Intellectual development','Dharmakirti further elaborated Buddhist epistemology associated with Dignaga.','india'],
['Dignaga','Gangesa','Parallel comparison','Buddhist and Nyāya epistemological inquiry address overlapping issues with distinct conceptual resources; no personal interaction is claimed.','india'],
['Shen Kuo','Bi Sheng','Documentation','Shen Kuo’s Dream Pool Essays include a description of Bi Sheng’s movable-type practice.','song'],
['Xu Guangqi','Matteo Ricci','Collaboration','They collaborated on the 1607 Chinese translation of parts of Euclid’s Elements.','qing'],
['Xu Guangqi','Johann Adam Schall von Bell','Institutional association','Late Ming calendrical reform involved Chinese and Jesuit specialists at the imperial bureau.','qing'],
['Euclid','Matteo Ricci','Translation & reading','Parts of Euclid’s Elements circulated through translation by Ricci and Xu Guangqi.','qing'],
['Maya scribal communities','Inka khipu specialists','Parallel comparison','Distinct American inscription and accounting traditions allow comparative inquiry without asserting a line of influence.','inka'],
['Egyptian scribal communities','Mesopotamian astronomical scribes','Parallel comparison','Compare how different scribal institutions recorded and transmitted practical and celestial knowledge.','egypt'],
['Henry Oldenburg','Isaac Newton','Institutional association','Correspondence and publication through the Royal Society connected Newton’s early optical work to wider scholarly appraisal.','optics']
].map(([a,b,type,why,ref],i)=>({id:'e'+i,a:KA_PNAME[a],b:KA_PNAME[b],type,why,ref})).filter(e=>e.a&&e.b);
// Each lens is an independent analytical question; the comparison does not assert personal influence.
const KA_LENS=[
['Barseghyan','Hakob Barseghyan','Accepted elements and employed methods','Which community accepted or pursued a theory? How can its actual appraisal methods be reconstructed?','The Laws of Scientific Change (2015)|https://link.springer.com/book/10.1007/978-3-319-17596-6'],
['Kuhn','Thomas Kuhn','Paradigms and puzzle-solving','Which shared exemplars, problems and standards organized normal research? When do crises and changes in paradigms occur?','Stanford Encyclopedia of Philosophy, Thomas Kuhn|https://plato.stanford.edu/entries/thomas-kuhn/'],
['Lakatos','Imre Lakatos','Research programmes','What commitments are protected, what auxiliary hypotheses change, and does a programme make novel successful predictions?','Stanford Encyclopedia of Philosophy, Imre Lakatos|https://plato.stanford.edu/entries/lakatos/'],
['Fleck','Ludwik Fleck','Thought collectives','How does trained perception and circulation between expert and wider communities make facts recognizable?','Genesis and Development of a Scientific Fact (1935).'],
['Merton','Robert K. Merton','Norms and rewards','How do priority, recognition, norms and institutions shape knowledge production? Where do practices diverge from ideals?','The Sociology of Science (1973).'],
['Bourdieu','Pierre Bourdieu','Scientific fields and capital','Who possesses scientific capital, controls legitimate questions and gains recognition? How autonomous is a field?','Science of Science and Reflexivity (2004).'],
['Latour','Bruno Latour','Networks and inscriptions','Which instruments, inscriptions, people, organizations and material arrangements make claims durable and portable?','Science in Action (1987).'],
['Gieryn','Thomas F. Gieryn','Boundary-work','How do actors draw boundaries between science and non-science to claim authority, resources or autonomy?','Cultural Boundaries of Science (1999).'],
['Jasanoff','Sheila Jasanoff','Co-production','How do scientific knowledge and social order constitute one another through expertise, governance and public authority?','States of Knowledge: The Co-production of Science and Social Order (2004).'],
['Raj','Kapil Raj','Circulation and knowledge-making','How does knowledge change as heterogeneous actors negotiate, translate and make it across sites?','Relocating Modern Science (2007).'],
['Harding','Sandra Harding','Situated knowledge and objectivity','Whose experiences and labor are excluded, and how might examining social location strengthen inquiry?','Whose Science? Whose Knowledge? (1991).']
];
for(let [short,name,approach,bio,source] of KA_LENS)if(!KA_PEOPLE.some(p=>p.name===name))KA_PEOPLE.push({id:'p'+KA_PEOPLE.length,name,ref:'philosophies',region:'Philosophy and sociology of science',node:null,bio,approach,sources:[source]});
const KA_GLOBAL_PROBLEMS=[
['maragha','Planetary prediction and physical explanation','How can mathematical predictive devices be reconciled with accounts of physical motion?','maragha.world'],
['qing','Calendar reform and authority','How do reliable calculations become authoritative for a court and society?','qing.world'],
['india','The sources of knowledge','Which cognition-generating processes warrant belief?','india.method'],
['optics','Seeing and physical light','How do light and the eye interact to make vision possible?','islam.light'],
['timbuktu','Learning, manuscripts and specialized calculations','How is technical and religious learning preserved, taught and recirculated?','timbuktu.method'],
['kerala','Astronomical approximation and derivation','How can astronomical quantities be calculated precisely and justified?','kerala.number'],
['maya','Calendar cycles and social coordination','How do specialists reckon recurring celestial and calendrical phenomena?','maya.craft'],
['inka','Material inscription and administration','How do societies produce reliable records through distinct material forms?','inka.number'],
['song','Ordered nature and courtly calculation','How are calendrical observation and technical knowledge organized?','song.world'],
['egypt','Scribal mathematics and practical reckoning','How do practical tasks become teachable mathematical procedures?','egypt.number'],
['babylon','Celestial periodicity','How can specialists compute recurrent celestial phenomena from observations?','babylon.world']
];

// Expanded explanatory paragraphs for instrument, institutional and circulation detail records.
{
 const detail={
 "i0": [
  "A geometrical model can be manipulated while observing the actual sky, allowing practical problems of time and position to be worked through using the same instrument.",
  "The instrument depends on precise graduation and projection as well as knowledge of how to align and read it. Access therefore requires collaboration among makers and users who acquire specialist skills.",
  "A reading depends on the accuracy of the scales and appropriateness of the projection to the observer's location. Its successful use cannot independently establish the physical arrangement of planets."
 ],
 "i1": [
  "Repeated visual observations of previously inaccessible appearances change the types of claims that astronomers can compare, including the shape and illumination of bodies and their relative motions.",
  "Optical manufacturing, access to suitable lenses and practice in recognizing artifacts determine whose observations become credible. Drawings, descriptions and repeated viewing help communicate results to others.",
  "An enlarged appearance has to be distinguished from distortions created by the optical system. Even reliable images may be predicted by different rival models, requiring independent tests."
 ],
 "i2": [
  "The tables turn accumulated observations and mathematical relations into reusable computational resources, allowing astronomers to appraise predictions for a particular date or location.",
  "Their maintenance depends on people who observe, calculate, copy and update parameters. Users must understand both the written conventions and the conditions under which a table can be applied.",
  "Correct predictions are evidence of calculational adequacy rather than an automatic demonstration of the assumed motions. Errors can arise through outdated parameters, transcription or inaccurate observations."
 ],
 "i3": [
  "The balance allows changes in solid materials and gases to be related through a common measurable quantity, changing which chemical explanations can be compared systematically.",
  "Reliable comparison requires trained operators, calibrated weights and apparatus suited to retaining the relevant substances. Laboratories with different material resources may have unequal capacity for precise measurement.",
  "Mass accounting refers to a defined system and depends on whether material has entered or left it during the reaction. Careful procedure and attention to gaseous products are therefore essential."
 ],
 "i4": [
  "Separating gaseous products from the surrounding atmosphere allows their properties to be compared through experiments, contributing to the formation of pneumatic chemistry.",
  "Glassworkers and chemists must construct vessels and handle samples consistently so that materials can be transferred and investigated instead of immediately dispersing into ordinary air.",
  "A sample collected over water may differ from what was originally generated because of dissolution or reaction. The chemical identity and role of the recovered material require additional tests."
 ],
 "i5": [
  "Specimens brought into a shared location make geographical comparisons possible and provide material for arguments about classification, variation and historical relationships.",
  "Collectors, preparators, taxonomists and local intermediaries contribute different forms of labor to a collection. Institutions determine which specimens are preserved, labeled and accessible for subsequent investigation.",
  "A collection reflects choices about what is worth collecting and whose records are preserved. Patterns inferred from it must be interpreted alongside gaps in coverage and the circumstances in which materials were acquired."
 ],
 "i6": [
  "Statistical representation allows researchers to connect the inheritance of individual factors with measurable patterns of variation in populations over time.",
  "Researchers need mathematical training, reliable measurement and access to comparable data. Journals and professional communities help establish the conventions through which a model can be evaluated.",
  "Different assumptions can yield similar statistical patterns. Establishing a causal process requires independent evidence about the inheritance, population history or conditions represented in the model."
 ],
 "i7": [
  "Sequences make it possible to compare variation using standardized information about molecular material, extending the evidence available for reconstructing population relationships.",
  "Specialist sample preparation, laboratory facilities, analysis software and curated repositories contribute to the production and interpretation of sequence data. These resources determine which organisms and populations can be studied.",
  "An inferred relationship depends on the origin and coverage of the sampled sequences and assumptions of the analytical model. Molecular data do not automatically settle every feature of a population's history."
 ],
 "i8": [
  "Magnification brings cellular and microbial structures into a range accessible to direct visual comparison, changing what can count as observable biological evidence.",
  "Preparing a specimen and using suitable illumination and lenses require practical skills. Shared images and descriptions help different laboratories scrutinize the features identified by an observer.",
  "The preparation technique may alter a specimen or make some structures more visible than others. Identifying an organism or structure is only one part of establishing its causal role."
 ],
 "i9": [
  "Culturing an organism under specified conditions allows investigators to examine its characteristics and reproducibly compare samples that would otherwise be difficult to distinguish.",
  "Reliable cultivation involves specialized materials and training in preparation, handling and avoiding contamination. Institutional facilities shape which organisms can be investigated safely and consistently.",
  "Cultivation favors organisms that can reproduce under the chosen conditions. A controlled isolate may not reproduce the complex relations among microbes, hosts and environments in naturally occurring illness."
 ],
 "i10": [
  "Mapping cases can reveal spatial regularities and help investigators relate illness to water sources, housing, workplaces or other features of the distribution of exposure.",
  "Constructing a map depends on records, local investigation, geographical knowledge and the reliable identification of cases and their circumstances. These resources are often distributed unequally across communities.",
  "A map makes an association visible, but different mechanisms can produce similar spatial patterns. Establishing a particular route of transmission requires comparative information about actual exposures."
 ],
 "i11": [
  "By measuring thermal changes within a defined apparatus, researchers can compare energy transfers in chemical and physical transformations that differ in their other characteristics.",
  "Calibration requires knowledge of the materials and thermal properties of the apparatus, consistent sample preparation and carefully reproduced procedures. Reliable instruments extend the comparability of results across laboratories.",
  "The observed temperature change must be related to the relevant heat capacities and exchanges with the surroundings. Results become unreliable if important losses or calibration errors are ignored."
 ],
 "i12": [
  "By specifying work input and observing changes in temperature, the apparatus makes the proposed equivalence of thermal and mechanical processes quantitatively appraisable.",
  "Construction and operation require cooperation between instrument makers and skilled experimenters who can measure quantities and estimate losses. The resulting precision is part of the experimental argument.",
  "Heat exchanged with the surroundings and with the apparatus itself must be distinguished from the effect under study. Repetition and comparison are necessary to assess whether apparent equivalence is robust."
 ],
 "i13": [
  "Distinct frequencies are transformed into visible or measurable patterns against which theoretical predictions about light and matter can be tested systematically.",
  "Optical specialists, instrument manufacturers and researchers develop techniques for measuring and comparing spectra. The credibility of an identification depends on the way the apparatus is calibrated and used.",
  "Instrumental artifacts, overlapping lines and errors of interpretation can obscure the signal. A successful spectral prediction also need not establish a unique physical explanation of the processes producing it."
 ],
 "i14": [
  "Detector designs turn interactions that cannot be observed directly into measurable signals from which distributions and event characteristics can be reconstructed.",
  "Teams of engineers, technicians, experimentalists and analysts sustain the hardware, calibration procedures and computation required to produce usable records and evaluate their uncertainty.",
  "A reconstructed event is an inference from a particular instrument response, not an unmediated view of the original interaction. The background and detector performance must be incorporated into the interpretation."
 ],
 "i15": [
  "Depth measurements taken along survey paths can be assembled into representations of ridge systems, trenches and other underwater features. The ocean basin becomes a continuous geographical object of inquiry.",
  "Reliable surveys require access to ships, navigation techniques and skilled teams who can collect and process signals over extended periods. Funding determines which regions receive independent and repeated coverage.",
  "Depth inference requires assumptions about sound propagation and knowledge of the ship's location. Sparse measurements can miss features, and an accurate map still requires geological interpretation."
 ],
 "i16": [
  "Magnetic profiles allow relationships between measured variations, ridge locations and the known history of field reversals to be compared across sections of the ocean floor.",
  "Survey teams coordinate precise location, instrument readings and the correction and sharing of measurements. Laboratory and field specialists contribute distinct expertise to the interpretation of anomalies.",
  "The existence of an anomaly does not identify its cause by itself. Different geological structures and external magnetic influences must be evaluated before relating a recorded pattern to seafloor history."
 ],
 "i17": [
  "Timing and characteristics of the signals at different stations provide evidence about the location and mechanism of a disturbance and the material through which waves propagate.",
  "Continuous networks rely on reliable timekeeping, maintenance and protocols for sharing measurements. Geophysical analysis combines observations collected under different local conditions.",
  "The distribution of stations affects which events can be identified and how precisely their location can be estimated. Inferences about Earth's interior depend on additional mathematical assumptions."
 ],
 "i18": [
  "A computer can execute formal representations repeatedly and at scale, enabling researchers to examine models and explore problems beyond the practical limits of manual calculation.",
  "Hardware design, software development, funding and specialized training are required to build useful computational tools. Access to equipment and infrastructure conditions the problems available to investigators.",
  "A calculation is constrained by the model, data and algorithm supplied to the machine. Computational feasibility and numerical outputs must be distinguished from empirical validity or adequate representation of the problem."
 ],
 "i19": [
  "Standardized sets of tasks make it possible to compare systems under defined evaluation conditions and orient research toward measurable performance goals.",
  "Dataset construction requires decisions about examples, labels and relevant outcomes, often through contributions from many data workers and research organizations. Maintaining the benchmark adds further institutional labor.",
  "Performance reflects the selected task and evaluation procedure. Overlap with training material, unrepresentative data and metrics that obscure uneven error can limit the conclusions drawn from a high score."
 ],
 "i20": [
  "Parallel computation makes large-scale training and experimentation feasible, allowing new research programs to emerge around architectures and data quantities previously difficult to use.",
  "The infrastructure depends on hardware acquisition, power, cooling, maintenance and specialized software engineering. Unequal access to these resources changes the organization of computational research.",
  "Greater computational capacity facilitates particular operations but does not establish that the resulting system is reliable or beneficial. Its practical effects depend on training choices, evaluation and the institutions controlling deployment."
 ],
 "i21": [
  "Worked problems illustrate the procedures available for practical calculation and show how specialist skills could be organized into teachable exemplars.",
  "Scribal training involves mastering notation and conventional procedures within a restricted educational and administrative setting. The surviving material is a product of that specialized activity.",
  "The example documents particular cultivated practices of reckoning rather than the complete distribution of mathematical knowledge across ancient Egypt. The wider context must be reconstructed from other evidence."
 ],
 "i22": [
  "Accumulated numerical records make recurrent celestial phenomena available for comparison and calculation across extended periods, enabling techniques to be refined over generations.",
  "Long-term recordkeeping depends on trained scribes, institutions supporting observation and the preservation and reproduction of tablets. Competence in specialist writing is essential to the activity.",
  "Surviving tablets are only part of the observational and computational work conducted within those communities. Regular prediction can be studied without assuming that it entails a particular physical description of the cosmos."
 ],
 "i23": [
  "Arranging rods in positions gives mathematical operations a manipulable material representation, allowing place-value relations and intermediate steps to be made visible to experienced users.",
  "The skill is reproduced through examples, specialist instruction and practical settings in which reliable calculation matters. Material tools become effective through learned conventions about their arrangement.",
  "Reconstructing a procedure from a surviving written account may not capture the variety of actual material practice. The instrument's use should be understood in its historical setting."
 ],
 "i24": [
  "Repeated reproduction of a carved text makes it possible to circulate stable copies for reference and teaching without individually rewriting every copy.",
  "Carving blocks, producing paper and distributing books depend on specialized labor and economic and institutional support. Publishers and patrons help determine which materials have the widest circulation.",
  "Multiplication does not determine who can read or obtain the texts, and errors in the block can be reproduced across many copies. The effects of printing vary with its social organization."
 ],
 "i25": [
  "Precision measurement creates a basis for comparing celestial calculations with observations and evaluating proposals to revise inherited geometrical devices.",
  "Patronage brings instruments, makers, astronomical specialists and assistants together, allowing long-term observations that are difficult to sustain through individual effort.",
  "Increased positional accuracy can reveal deficiencies of a model but may not distinguish arrangements giving the same relative positions. Physical and mathematical appraisal remain distinguishable."
 ],
 "i26": [
  "Records relate recurrent celestial cycles to calendrical calculations and specialist practices of coordinating ritual and political activity across time.",
  "Producing and interpreting the records requires mastery of notation and associated traditions within particular courtly and ritual settings. More widespread forms of reckoning are less visible in surviving elite records.",
  "Modern interpretations depend on the uneven survival and readability of written and monumental evidence. Conclusions about one calendrical or ritual practice should not be generalized to every community."
 ],
 "i27": [
  "The arrangement and material properties of cords preserve numerical relations in a form suitable for administrative accounting and the coordination of distributed activities.",
  "Specialists acquire practical conventions for constructing and interpreting the records, within administrative networks that gather information about communities and resources.",
  "Numerical structures are relatively well understood, but broader proposals about encoding narrative or categorical information involve continuing research and should not be treated as settled."
 ],
 "i28": [
  "Astronomical manuscripts connect calculations of celestial events with teaching, religious timekeeping and other practical activities sustained through scholarly networks.",
  "Copyists, teachers and libraries contribute to creating and circulating texts, while access depends on local educational relationships and the preservation of collections.",
  "A surviving manuscript documents particular forms of learned activity and circulation; it cannot reveal every local practice or establish how all readers understood the text."
 ],
 "i29": [
  "The mathematical treatment of series and approximations enables specialists to refine astronomical and numerical reasoning and articulate increasingly detailed justifications.",
  "Textual commentary and teaching lineages preserve worked arguments, procedures and the skills required to interpret them. Specialist language and access to instruction influence circulation.",
  "Similar mathematical constructions elsewhere provide a basis for comparison, but independent development and documented borrowing must be distinguished through specific historical evidence."
 ],
 "i30": [
  "The calendar creates an authoritative public schedule through the choice, coordination and implementation of mathematical parameters and observational standards.",
  "Specialist officials, translators and practitioners cooperate in the astronomical bureau, supported by court resources and subject to the political responsibilities of official timekeeping.",
  "A selected calculation can be incorporated through institutional decisions without requiring uniform assent to its earlier cosmological context. Accuracy, jurisdiction and political legitimacy remain distinct considerations."
 ]
};
 const fields=["consequence","access","limit"];
 for(const record of KA_INSTRUMENTS){
  const ex=detail[record.id];
  if(ex)fields.forEach((field,i)=>record[field]+=' '+ex[i]);
 }
}
{
 const detail={
 "s0": [
  "These institutions create a practical demand for people able to maintain records and calculate quantities involved in the management of property, supplies and labor.",
  "Training makes procedures recognizable and repeatable by having students learn notation and work through established examples of problems encountered in administrative life.",
  "Correctness can be judged by comparing a result with a known exemplar or its usefulness in an actual reckoning task, tying recognized competence to reliable procedural work.",
  "Specialist writing and calculation are unevenly distributed social resources. Surviving evidence of scribal education cannot be treated as a comprehensive picture of common knowledge."
 ],
 "s1": [
  "Maintaining records over long periods requires material support, trained personnel and institutions with reasons to preserve calculations and interpretations across generations.",
  "Collections of tablets supply models and observations that subsequent scholars can copy, compare, reinterpret and extend through specialist practices.",
  "Regularities in sequences of observations can be assessed against established calculational methods, while interpretive traditions supply criteria relevant to particular types of scholarly work.",
  "The ability to read, produce and retain technical records depends on training and positions within the temple, court or other learned communities. Unequal preservation also conditions modern historical knowledge."
 ],
 "s2": [
  "Intellectual activity takes place across heterogeneous settings rather than within a single ancient organization. Material and social support for teachers makes the sustained transmission of technical arguments possible.",
  "Learners acquire concepts and methods through engagement with arguments, formal problems and transmitted texts. Different schools reproduce their approaches through teaching and continuing criticism.",
  "What counts as satisfactory justification varies among mathematical demonstration, philosophical reasoning and the interpretation of phenomena. These standards can overlap without being identical.",
  "Access depends on the social arrangements of particular cities and schools and the ability to participate in literate and learned traditions. Their histories should not be generalized into an undifferentiated ancient public."
 ],
 "s3": [
  "Patrons finance and encourage the movement of books, specialists and technical expertise, while markets and households also participate in their production and circulation.",
  "Translators reconstruct arguments and specialist vocabularies, after which scholars use the texts as the basis of criticism, new calculations and theoretical development.",
  "A translation can be appraised for its accuracy and conceptual adequacy, while newly available mathematical and medical problems become subjects of independent investigation.",
  "Competence in several languages and access to manuscripts and patronage shape the opportunities available to different participants. The network cannot be reduced to a single religious or ethnic identity."
 ],
 "s4": [
  "The state has a practical interest in accurate calendars, while printing and learned communities create channels through which technical resources can circulate more widely.",
  "Records, worked calculations and texts permit specialist methods to be transmitted through bureaucratic responsibilities and scholarly teaching rather than recreated from scratch.",
  "Calculations may be tested through comparisons with observed events, while the competence of officials is also judged through their performance of recognized administrative duties.",
  "Political appointments and unequal access to training condition whose judgments have official force. Commercial and institutional circulation can make texts available beyond particular offices without erasing these inequalities."
 ],
 "s5": [
  "Scholarly activity rests on relationships that sustain the time, language training and material conditions needed for continued philosophical inquiry.",
  "Successive commentators develop inherited definitions and distinctions, producing intellectual lineages through argument, teaching and careful engagement with rival positions.",
  "The validity of a proposed cognition or inference is evaluated using explicit criteria and counterarguments, with significant differences among philosophical approaches.",
  "Access to specialist linguistic education and recognized teachers varies with social position and institutional circumstances. The circulation of arguments can exceed a single lineage while participation remains differentiated."
 ],
 "s6": [
  "Corporate privileges provide universities with continuity as institutions of study, and relationships with ecclesiastical and political authorities supply resources and constraints for intellectual life.",
  "Standardized teaching and formal debate organize how students acquire intellectual techniques and demonstrate competence in different fields through successive stages of training.",
  "Appraisal involves established textual and doctrinal standards as well as the reasoning displayed through disputation and demonstration. Their relationship varies across subjects and locations.",
  "Recognized qualifications and institutional membership distribute legitimacy unevenly. Admission and teaching authority are conditioned by status, gender and jurisdiction, alongside the intellectual standards of particular communities."
 ],
 "s7": [
  "The observatory draws diverse specialists and expensive resources into one program, allowing sustained observation, mathematical reconstruction and collaboration beyond the means of a single scholar.",
  "Repeated measurements and comparisons support the construction of tables, while theoretical criticism of inherited geometrical constructions becomes a practice shared among astronomers.",
  "Precision supplies constraints on acceptable calculations, alongside mathematical demonstrations and arguments about the physical credibility of the structures used to produce them.",
  "Political patronage gives the work material stability but also makes it dependent on support and continuity. Specialist skill and access to the institution condition who can contribute to its recognized results."
 ],
 "s8": [
  "The production of records and inscriptions is connected to the needs and authority of courtly and ritual organizers who commission and sustain specialist labor.",
  "Training preserves conventions for recording quantities, dates and events, connecting scribal calculation to practical and ritual activity through recurring procedures.",
  "Recognized calendrical knowledge requires competence in the specialist representation and interpretation of recurring events within the community's institutions of authority.",
  "Surviving evidence is concentrated in particular settings and does not necessarily document the knowledge and work of all social groups. Modern reconstruction must account for selective preservation."
 ],
 "s9": [
  "Roads, officials and labor systems make possible the gathering and transmission of information required for managing resources across a politically integrated territory.",
  "Specialists translate local information into records used for accounting and administration, reproducing knowledge through practical routines and learned material conventions.",
  "The value of records depends on their capacity to support reliable comparison, allocation and communication across administrative settings. Verification has a concrete place in maintaining coordination.",
  "The knowledge system is connected to the asymmetrical relationships of imperial administration. Local expertise may be incorporated into a broader network without giving communities equal authority over its uses."
 ],
 "s10": [
  "Manuscript collections depend on resources for acquiring, copying and preserving texts and on scholarly relationships extending beyond a single city or library.",
  "Teaching and commentary connect available texts to living intellectual practices, enabling learners and travelers to extend the circulation and interpretation of specialized resources.",
  "Recognition rests on demonstrated command of authoritative scholarship and the ability to apply learned reasoning to relevant legal, religious and practical questions.",
  "Access to books and teachers depends on particular households and educational relationships, and the historical preservation of those collections is uneven. Disruptions of the networks affect what is known today."
 ],
 "s11": [
  "The sustained study of astronomy and calculation draws on the continued availability of learned resources and relationships that support specialized training.",
  "Commentarial work makes inherited techniques available for modification, mathematical justification and practical calculation within historically specific linguistic traditions.",
  "Appraisal involves the ability to derive or explain a procedure and use it to obtain reliable mathematical or astronomical results. Technical innovations become recognizable within the tradition through these shared criteria.",
  "Participation requires mastery of specialized language and procedures through appropriate teachers. Evidence of the full organization of these institutions is more limited than that of surviving mathematical texts."
 ],
 "s12": [
  "Political authority allocates offices, equipment and responsibilities for a calendar that structures public and ritual time. Reform therefore requires resources and cooperation across specialist roles.",
  "Translated methods, long-term observations and computational procedures become incorporated into repeated routines of recalculation, compilation and dissemination.",
  "Rival procedures can be compared through observable astronomical events, yet official adoption also requires decisions by political and administrative authorities.",
  "Appointment processes and interactions among specialists of different linguistic and religious backgrounds determine whose technical judgments acquire lasting institutional force."
 ],
 "s13": [
  "Court support provides positions, instruments and access to scholarly contacts, allowing some practitioners to accumulate observations and pursue mathematical problems over extended periods.",
  "Records and arguments circulate through employment relationships, correspondence and publications, making findings available for comparison beyond their original site of production.",
  "Precision measurements and mathematical calculations are scrutinized through specialist connections, while patronage and recognized competence also influence participation and credibility.",
  "Access to material resources and employment varies substantially by court and academy. Political and confessional relationships may enable inquiry in one setting while constraining it elsewhere."
 ],
 "s14": [
  "A chartered body and the resources of members support sustained meetings and exchange, while printing makes particular forms of experimental communication available to a wider readership.",
  "Reports and demonstrations allow researchers to present procedures and findings, revise claims in response to criticism and build a cumulative record of inquiries.",
  "Collective scrutiny develops through communication of observations and judgments about what can be replicated or reliably witnessed. These practices and their norms evolve historically.",
  "The organization of fellowship and publication differentiates formal participation from other forms of intellectual and practical labor. Wealth, gender and social connections influence access and recognition."
 ],
 "s15": [
  "Medical and commercial work create demand for the handling and transformation of materials, while workshops and patrons provide spaces, equipment and supplies for investigation.",
  "Recipes and procedures transmit practical techniques, and apprenticeship develops tacit skills that cannot always be recovered from written instructions alone.",
  "The ability to produce repeatable changes under relevant conditions provides a practical criterion of success. Increasing attention to quantitative accounting introduces further standards of comparison.",
  "Access to expensive materials and specialized instruction shapes the capacity to perform experiments. Occupational status and gender can affect whether practical labor becomes publicly acknowledged expertise."
 ],
 "s16": [
  "Academies and educational institutions provide recurring opportunities to share experiments, agree on terms and publish or teach the results to new generations of researchers.",
  "Reproduction requires the establishment of a recognizable technical language alongside repeatable experimental procedures. Textbooks and translations make this combined practice portable across settings.",
  "Researchers compare material transformations and quantities within a systematic vocabulary, and educational and editorial processes contribute to selecting authoritative formulations.",
  "The capacity to standardize names and teach them gives particular communities influence over what classifications appear legitimate. Alternative vocabularies may lose institutional standing despite their historical usefulness."
 ],
 "s17": [
  "Collection building requires sustained financial and logistical support, with many materials obtained through travel, collecting partnerships and the unequal relationships associated with empire.",
  "Specialists turn specimens and their recorded circumstances into comparable objects through preservation, labeling and arrangements of classification and storage.",
  "The credibility of comparisons depends on whether identification and provenance can be evaluated, and on how consistently characteristics are recorded across specimens.",
  "Institutions and collectors exercise control over what materials are gathered, whose classifications matter and which collections are available. The contributions of local labor and knowledge are not always visible in the final record."
 ],
 "s18": [
  "Specialized environments make it possible to maintain organisms, carry out repeated generations of experimental work and provide researchers with mathematical and laboratory resources.",
  "Crossing experiments, shared methods of recording variation and statistical investigation allow researchers to reproduce, criticize and extend findings across research groups.",
  "A hereditary explanation can be tested against observed segregation, variation and population distributions, with different types of evidence answering distinct questions.",
  "Long experimental schedules and access to organisms, equipment and specialized training restrict the range of problems that can be studied. Institutional support shapes the scale and continuity of research."
 ],
 "s19": [
  "Public funding and administrative authority enable officials to collect records, inspect conditions and coordinate interventions that individual practitioners could not implement alone.",
  "The same procedures that document health conditions can organize ongoing interventions, linking routine classification and public communication to the maintenance of built environments.",
  "Observed changes in disease rates provide criteria for appraisal, but policy effectiveness is also assessed in relation to practical priorities and political judgments. Those standards must be distinguished from causal confirmation.",
  "Unequal living conditions influence exposure and the information that enters official records. The political distribution of authority affects which communities receive resources and who participates in decisions."
 ],
 "s20": [
  "The concentration of resources into a specialized research organization supports the production of microbial knowledge and its application to practical medical problems over time.",
  "Researchers reproduce skills through laboratory instruction, cultivation, controlled experiments and collaboration with clinical and public health institutions.",
  "Results are appraised through repeatable demonstrations, comparisons with clinical outcomes and specialized communication of procedures. Each kind of evidence supports somewhat different claims.",
  "The organization of specialized expertise affects access to training and interventions. The circulation of methods through colonial systems also joins empirical work to unequal political relationships."
 ],
 "s21": [
  "Demands for engineers give educational institutions sustained opportunities to develop apparatus, mathematical tools and curricula, linking technical inquiry to practice.",
  "Students learn to work through calculations, construct or interpret technical designs and compare measured behavior with formal expectations under standardized conditions.",
  "Successful design and reliable measured performance are criteria that connect mathematical reasoning to practical consequences, while theoretical analysis can identify general limits.",
  "Credentials define who is recognized as a professional, and facilities condition the scale and kind of problems available for practical study. Technical authority becomes institutionally organized."
 ],
 "s22": [
  "Laboratories provide the time, equipment and professional organization needed to conduct precision experiments and maintain long-term research programs.",
  "Standardized apparatus, instrument maintenance and documented procedures make observations comparable across sessions and researchers, while publications transmit results for criticism.",
  "Claims gain strength when identifiable sources of error are controlled and empirical records can be systematically compared with mathematical expectations and independent findings.",
  "The specialization of laboratory work creates roles with differentiated access to resources and recognition. Professional and organizational structures influence which projects receive scientific attention."
 ],
 "s23": [
  "Research institutes concentrate mathematical and experimental expertise and provide resources for exchanging problems and arguments among specialists in different places.",
  "Seminars and correspondence permit reformulations to be developed, tested against common problems and transmitted to emerging generations of theoretical physicists.",
  "Researchers compare numerical consequences with observations and critically evaluate the formal consistency and interpretive commitments of rival approaches.",
  "The capacity to study within these networks depends on appointments, travel and fellowship support, while persecution and political disruption can force exclusion and migration."
 ],
 "s24": [
  "Invited meetings bring geographically dispersed specialists into face-to-face discussion under arrangements made possible by private and institutional resources.",
  "Researchers exchange calculations and questions through presentations and discussion, making disagreements more explicit and identifying shared problems for further inquiry.",
  "A meeting can clarify areas of consensus and dispute through expert criticism, but participation and prestige are not substitutes for subsequent technical or experimental appraisal.",
  "The invited format concentrates recognition among a selected group, whose composition reflects professional hierarchies, international relationships and inequalities of access."
 ],
 "s25": [
  "The acquisition, operation and coordination of ships and instruments require substantial organizational resources, making marine research a long-term collective enterprise.",
  "Researchers gather observations along multiple routes, construct maps and profiles from them and circulate the records across specialized research groups.",
  "Independent forms of geophysical data can be appraised by testing whether they support a mutually consistent account of underwater structures and large-scale geological change.",
  "The availability of ships, datasets and specialist expertise influences which regions and problems can be investigated. The distribution of credit may obscure the labor involved in producing records."
 ],
 "s26": [
  "Coordinated large-scale observation requires national institutions and the capacity to align activities across political jurisdictions and different measurement environments.",
  "Shared standards and communication make it possible to combine observations collected by separate groups, expanding the scale of the phenomena subject to systematic comparison.",
  "Agreement across independently organized measurements gives researchers stronger constraints than any local record. Appraisal depends on verifying that methods and categories are comparable.",
  "Not all participants command equivalent equipment, funding or ability to share information. International cooperation organizes collective work while reflecting existing geopolitical inequalities."
 ],
 "s27": [
  "The organization mobilizes resources beyond a single laboratory or national institution, supporting experimental infrastructure whose design and maintenance require extensive coordination.",
  "Scientific work depends on engineers, technicians and researchers coordinating instruments, software, calibration and analysis protocols within collaborations that operate over extended periods.",
  "Appraisal integrates model predictions with detailed understanding of detector response, statistical uncertainty and procedures for collective scrutiny and agreement on results.",
  "Large facilities create new opportunities for participation alongside organizational boundaries governing access, roles and authorship. Public and institutional funding decisions shape the scope of research."
 ],
 "s28": [
  "Scarce computing capacity and grant priorities shape the projects available to researchers, while university appointments and graduate education create a longer-term specialized workforce.",
  "Software, worked demonstrations and publications transmit both conceptual approaches and practical skills through research groups, teaching and comparison with other laboratories.",
  "Appraisal may involve formal correctness, the performance of demonstrations or systematic testing on specified tasks. These methods measure different aspects of computational competence.",
  "Access to hardware and funding contributes to the visibility and development of particular research programs. Institutional priorities influence which types of intelligent activity researchers choose to formalize."
 ],
 "s29": [
  "Large-scale training and deployment require substantial investment in hardware, data collection, infrastructure and labor, giving platform owners distinctive capacities to direct research.",
  "Systems are created and updated through distributed work involving data, training, evaluation and user feedback, much of it occurring within organizational structures not open to public inspection.",
  "Benchmarks and internal assessments create measurable criteria of performance, while business goals and safety considerations may lead institutions to prioritize different outcomes. Independent scrutiny supplies additional standards.",
  "Control over infrastructure and data influences who can inspect, reproduce and deploy the systems. The organization of intellectual property and access affects scientific openness and broader public accountability."
 ]
};
 const fields=["resources","reproduction","appraisal","authority"];
 for(const record of KA_INSTITUTIONS){
  const ex=detail[record.id];
  if(ex)fields.forEach((field,i)=>record[field]+=' '+ex[i]);
 }
}
{
 const detail={
 "r0": [
  "The mathematical materials connect repeated celestial observation to techniques for identifying periodicities and computing future appearances.",
  "Their incorporation involves the adaptation of numerical procedures to new research problems and representations as they enter Greek-speaking scholarly contexts.",
  "The resulting mathematical work can employ inherited numerical relations while framing planetary motions through a distinct approach to geometry and explanation.",
  "The map establishes the geographical orientation of a broad historical relationship. The provenance and route of particular records require more specific documentary evidence."
 ],
 "r1": [
  "The translated works furnish established technical problems, systematic arguments and procedures for calculating, explaining and treating natural phenomena.",
  "Translators work between languages, reconcile manuscripts and reconstruct the meaning of specialized concepts under patronage and within active scholarly communities.",
  "The newly available materials are examined critically and become resources for indigenous mathematical and medical research, enabling novel arguments rather than an unchanged repetition.",
  "The displayed endpoints identify influential contexts of production and reception. The actual circulation of works may involve numerous locations, languages and successive versions."
 ],
 "r2": [
  "Astronomical and arithmetical materials offer numerical methods and parameters useful for computation within different mathematical traditions.",
  "Scholars render techniques intelligible within new languages and computational settings, developing adaptations suitable for the problems and conventions of local practitioners.",
  "Numerical resources gain new roles in astronomy and calculation as they enter different traditions of teaching, writing and mathematical inquiry.",
  "Claims about the movement of particular numerical or astronomical devices require distinctions among manuscripts, dates and intellectual lineages. The link represents a broader interaction."
 ],
 "r3": [
  "These works preserve and extend mathematical, philosophical and medical inquiries, making earlier arguments and newer research available for study in Latin.",
  "Translators and intermediaries negotiate specialist terminology and draw on multilingual contacts to make arguments intelligible to new audiences and scholarly institutions.",
  "The translated works enter new curricular and doctrinal contexts, providing material for further commentary, criticism and adaptation to locally significant problems.",
  "The mapped endpoints are representative of an extended process involving multiple regions and intellectual communities rather than a literal travel route followed by a particular work."
 ],
 "r4": [
  "The materials enable students and scholars to engage technical problems in astronomy together with philosophical arguments about the physical structure of the heavens.",
  "Teaching and textual transmission make translated works available through recognized educational programs, while commentary develops arguments in response to problems raised by readers.",
  "The organization of inquiry within university curricula links mathematical and natural-philosophical questions with wider intellectual debates and institutional standards of legitimacy.",
  "The map situates the circulation within representative sites of teaching and translation. Individual texts and arguments require their own documentary and geographical histories."
 ],
 "r5": [
  "The circulated resources include records and problems inherited from earlier astronomy alongside the specialist skills needed to reconstruct computational and observational techniques.",
  "Court patronage and the movement of scholars connect multiple locations of investigation, while teaching and correspondence sustain related mathematical programs.",
  "At observatories and other sites the resources support new geometrical constructions, renewed observations and more detailed scrutiny of inherited planetary models.",
  "The connection describes a broader scholarly network, not the exclusive origin of its intellectual techniques. Specific innovations can have different local and transregional histories."
 ],
 "r6": [
  "Collections sustain activities in religious education, jurisprudence and mathematical and astronomical reckoning, preserving resources relevant to several kinds of scholarly work.",
  "Traveling scholars, copyists and teaching relationships connect intellectual communities across routes also used for commerce, with manuscripts reproduced through local labor.",
  "The materials are incorporated into particular educational and practical settings, where their circulation generates new commentary and uses rather than mere replication.",
  "The line represents broad geographic connectivity. Identifying the origin and movement of a particular manuscript requires evidence from its contents, provenance and associated historical records."
 ],
 "r7": [
  "Textual arguments preserve worked calculations and develop methods for refining the quantities relevant to astronomical practice.",
  "Successive teachers and commentators examine, articulate and extend inherited reasoning within linguistic and specialist traditions that transmit mathematical competence.",
  "The lineages develop detailed mathematical justifications and techniques for approximation, illustrating innovation within locally sustained problems and practices.",
  "The route provides a schematic account of connections across a region. The relationship between two texts or specific individuals cannot be inferred from proximity or the mapped direction alone."
 ],
 "r8": [
  "Technical resources concern the representation and prediction of celestial events and the numerical and instrumental methods needed to administer calendars.",
  "Chinese scholars and Jesuit practitioners translate and adapt procedures through collaboration that is shaped by court requirements, language and competing political relationships.",
  "Selected techniques are incorporated into official calendrical work, where comparative precision and institutional decisions give the resulting knowledge its practical authority.",
  "The connection should be read as evidence of selective appropriation and co-production rather than a unilateral importation of an entire system of science or philosophy."
 ],
 "r9": [
  "Material records organize quantities and other information useful to the administration of resources and responsibilities across an extended territory.",
  "Administrative specialists and local communities participate through the movement of information and the maintenance of material records along networks of labor and communication.",
  "Knowledge gathering becomes a component of political coordination, transforming local information into comparable records and linking it to the requirements of the larger imperial administration.",
  "The map indicates representative relationships of administration and communication. It is not a reconstruction of the actual travel of a given record or specialist."
 ],
 "r10": [
  "Surviving records demonstrate how numerical, calendrical and ritual concerns could be linked in different communities and provide material for systematic comparison.",
  "The route is an analytical comparison undertaken through the interpretation of evidence from distinct settings; establishing particular historical connections needs a separate inquiry.",
  "Comparable problems of coordinating dates and recurrent events can be investigated without assuming that the same procedures, meanings or institutions developed identically.",
  "The two locations should be read as examples of distinct traditions, without interpreting their graphic connection as a claim about a directional path of transmission."
 ],
 "r11": [
  "Records of positions and especially discrepancies related to Mars create mathematical problems that can be investigated through successive theoretical and observational work.",
  "Access to Tycho's observations depends on the institutional and personal arrangements of court astronomy, and their significance becomes discussable through the mathematical arguments Kepler publishes.",
  "The comparison of calculations against unusually precise records motivates revision of orbital geometry, connecting shared observations with new standards of evidential appraisal.",
  "The line highlights an important relationship among representative research settings. Observations, scholarly relationships and mathematical techniques circulated through a larger set of institutions."
 ],
 "r12": [
  "Texts and visual and experimental reports let observations and arguments travel beyond their original site, permitting researchers to assess claims through published representations.",
  "Correspondents, editors and printers help assemble accounts and make descriptions of demonstrations available to audiences with the relevant specialist training.",
  "Learned publication allows criticism and comparison across locations while creating new questions about how far a written account can establish the credibility of a distant observation.",
  "Printed and interpersonal networks overlap but differ in reach and access. Mapped connections represent wider circulation rather than identifying every participant or correspondence."
 ],
 "r13": [
  "Investigators share findings about the properties of distinct airs and the apparatus and procedures used to produce, collect and compare them.",
  "Experiments and descriptions circulate among learned societies, travelers and laboratories, while particular local vocabularies shape how a communicated result is interpreted.",
  "Similar experimental operations can support rival theories until new concepts and agreed procedures help coordinate chemical classification and quantitative accounting.",
  "The connection represents the wider field of pneumatic investigation and chemical reform. It does not establish a priority claim or exclusive line of influence between two participants."
 ],
 "r14": [
  "Organisms and records of their origin furnish information about variation and distribution that can be investigated comparatively far from their places of collection.",
  "Transport and storage require networks of ships, scientific institutions and local intermediaries, whose work determines the condition and variety of the collected material.",
  "The concentration of specimens in particular institutions expands comparative research while rearranging authority over the interpretation and ownership of the materials.",
  "The pattern exemplifies an asymmetrical collecting relationship rather than tracing every object or treating originating regions as passive suppliers without knowledge of their own."
 ],
 "r15": [
  "Collected organisms and observations about their distribution supply evidence for considering the geographical relations among species and how those relations developed.",
  "The observations depend on extended field investigation, relationships with local inhabitants, collection practices and correspondence through which findings can be communicated to other researchers.",
  "Contrasts among specimens and their environments help articulate arguments about descent and differential reproduction while making the relations among individual locations a biological research problem.",
  "The graphic simplifies a complex history of travel and collaboration. The social conditions of collecting and the provenance of particular specimens require additional attention."
 ],
 "r16": [
  "Laboratory techniques and accounts of disease agents become resources for clinical and public health practices conducted within different social and environmental circumstances.",
  "Training, research materials and administrative channels connect medical experts across institutions, with local practitioners selecting and adapting techniques in their own contexts.",
  "The circulation produces new investigations and practical capacities while also connecting medical categories and interventions to the power of colonial authorities.",
  "The indicated connection represents an extensive institutional field rather than a specific named transfer. Local medical and political contexts remain indispensable to historical interpretation."
 ],
 "r17": [
  "Diagnostic methods and clinical and epidemiological observations provide resources for distinguishing particular infections and formulating practical interventions.",
  "Practitioners and officials gather information, undertake investigations and circulate results through local institutions and transregional educational and publication networks.",
  "Medical knowledge is produced and modified in the course of addressing local problems, within administrative arrangements that assign authority and resources unequally.",
  "The map represents a context of circulation rather than a documented itinerary for a specific scientific result. Particular networks and contributions must be established through historical evidence."
 ],
 "r18": [
  "Related formal techniques and mathematical problems circulate among researchers developing different representations and understandings of the emerging quantum theory.",
  "Meetings, advanced training, shared investigations and written exchanges enable specialists to compare computational achievements and formulate disagreements over interpretation.",
  "The movement of researchers and mathematical arguments allows communities to develop shared predictions while continuing to dispute the physical significance of their calculations.",
  "These are representative centers, not the only sites in which quantum theory developed. A particular connection between individuals or techniques requires further documentary specification."
 ],
 "r19": [
  "The movement involves trained people and the intellectual and practical capacities they carry, rather than a straightforward transfer of a finished body of knowledge.",
  "Persecution and forced displacement shape the opportunities of individual researchers, while recruitment and institutional support in new locations determine whether and how their expertise can be exercised.",
  "New research communities develop through altered relationships among people, resources and opportunities, even as displacement causes disruption and losses to individuals and institutions.",
  "The broad geographical link should not be read as one person's experience or a comprehensive picture of migration, which involved multiple routes and radically different circumstances."
 ],
 "r20": [
  "Records produced through oceanographic surveys and seismic monitoring become resources for geographically extensive comparisons of geological structures and processes.",
  "National institutions and international programs coordinate expeditions and procedures for distributing measurements among researchers with different forms of specialist expertise.",
  "Combining magnetic, bathymetric and seismic information permits a coherent account of the organization of Earth's surface that could not be assessed through one local record.",
  "The line represents a larger network facilitating comparability and access to findings. It does not establish that one specific bilateral partnership produced the resulting synthesis."
 ],
 "r21": [
  "Protocols for organizing and retrieving linked digital information provide resources for researchers to exchange documents and reference related materials across networked systems.",
  "Development and refinement involve technical specialists, institutions maintaining distributed network infrastructure and communities agreeing on interoperable standards for communication.",
  "Shared standards enable information to be linked and transmitted across institutional boundaries, changing the organization and scale of publication and research collaboration.",
  "The development and circulation of networked resources involve many participants and sites. The displayed nodes orient readers within a distributed system rather than presenting a complete network topology."
 ],
 "r22": [
  "Semiconductor technology and computational systems become available to researchers through networks that connect material production, software expertise and organization of research.",
  "Commercial relationships, conferences and university and corporate research make equipment and technical know-how available to particular groups, with resources distributed unevenly across institutions.",
  "Access to hardware and techniques changes which computational problems are feasible and who can develop or evaluate new systems at scale.",
  "The map is a qualitative representation of relationships among research and production settings, not a statistical account of the volume of trade or of all movements of equipment."
 ],
 "r23": [
  "The comparison identifies mathematical approaches to approximations and infinite series that can be investigated in terms of their procedures, results and purposes.",
  "Researchers can compare documented arguments from each tradition directly, examining the relationship between the problems posed and the techniques used to address them.",
  "Intellectual similarities reveal opportunities for comparative history while differences in notation, justification and astronomical or other motivations highlight distinct settings of mathematical development.",
  "A valid claim of direct borrowing would require evidence of transmission through identifiable texts or intermediaries. The comparison deliberately leaves that historical question open."
 ],
 "r24": [
  "Printing creates different possibilities for reproducing and distributing comparable texts under particular technical arrangements, facilitating historical comparison across regions.",
  "The comparison investigates printing technologies, economic arrangements and networks of readers and artisans through surviving evidence from the respective settings.",
  "Different configurations of literacy, institutions and access shape which texts are reproduced and how printing contributes to teaching, criticism or public administration.",
  "The schematic comparison points to independent historical settings rather than asserting a particular origin or transmission route. Similar consequences of a technology need not indicate a shared causal history."
 ]
};
 const fields=["object","mediation","change","caution"];
 for(const record of KA_ROUTES){
  const ex=detail[record.id];
  if(ex)fields.forEach((field,i)=>record[field]+=' '+ex[i]);
 }
}

{
 const lens={
 "Barseghyan": "Distinguish historically accepted accounts from theories merely pursued and identify the methods researchers actually use to judge them. This requires studying concrete appraisal decisions and allowing for heterogeneous communities.",
 "Kuhn": "Reconstruct the shared exemplars and recognized puzzles that organize research before deciding whether developments amount to an anomaly, a crisis or a broader disciplinary transformation.",
 "Lakatos": "Compare successive theoretical developments and identify protected commitments and adjustable assumptions. Appraise whether revisions generate independent successes or primarily accommodate already observed discrepancies.",
 "Fleck": "Examine how education, conventions of representation and communication establish the capacity to recognize a fact. Trace the transformations that occur when findings travel among differently situated thought collectives.",
 "Merton": "Investigate how recognition, institutional resources and expectations of scientific conduct organize research. Consider the relation between professed norms and the actual distribution of opportunities, rewards and credit.",
 "Bourdieu": "Map the unequal positions and resources of participants competing to define legitimate problems and evaluation standards. Ask how the field's internal criteria relate to institutional and external sources of influence.",
 "Latour": "Follow concrete transformations through instruments, records and organizational relations as phenomena become reproducibly communicable. Examine the work that permits a claim to travel, stabilize or be challenged.",
 "Gieryn": "Examine when participants define their work as scientific and distinguish it from rival forms of inquiry or expertise. Investigate the resources, autonomy and credibility affected by those classifications.",
 "Jasanoff": "Trace how scientific categories and procedures organize governance while institutional and political arrangements help define objects of inquiry. Study these two processes together in their specific historical setting.",
 "Raj": "Follow the practical work of translation, adaptation and negotiation linking specialists across locations. Avoid assuming that knowledge was fully formed at one origin and passively received elsewhere.",
 "Harding": "Identify how social location affects the questions asked, information gathered and assumptions left unexamined. Consider whether broader participation and explicit examination of standpoint can improve the reliability of inquiry."
};
 for(const item of KA_LENS){const extra=lens[item[0]];if(extra){const before=item[3];item[3]+=' '+extra;const person=KA_PEOPLE.find(p=>p.name===item[1]);if(person&&person.bio===before)person.bio=item[3];}}
}

// Expand short biographies while preserving the original profile and source links.
{
 const biographies={
 "Claudius Ptolemy": "Ptolemy's geometrical devices enabled astronomers to compute planetary positions despite the irregularity of their apparent motion. His work became a foundational object of teaching, translation, criticism and revision across Greek, Arabic and Latin scholarly communities, with sustained debate over the physical meaning of its mathematical constructions.",
 "Nasir al-Din al-Tusi": "Al-Ṭūsī participated in a collaborative observatory tradition supported by Ilkhanid patronage, where astronomers reconsidered mathematical and physical problems in inherited astronomy. His geometrical work demonstrates how substantial innovation could occur through critical reconstruction of established devices without necessarily abandoning geocentric cosmology.",
 "Nicolaus Copernicus": "Copernicus's De revolutionibus makes Earth a moving planet and explains some apparent planetary motions through relative orbital geometry. Its reception involved disagreements about whether mathematical success established a physical order, leaving later investigators to address terrestrial mechanics and the absence of observed stellar parallax.",
 "Tycho Brahe": "Brahe organized long-term observational work at Uraniborg and Stjerneborg, relying on instruments, assistants and royal patronage. His proposed system maintained a stationary Earth while relating the motion of other planets to the Sun, making it a serious observational rival to Copernican astronomy.",
 "Johannes Kepler": "Kepler's access to Brahe's Mars records made discrepancies from competing calculations a central problem. His elliptical orbits and mathematical treatment of varying speeds connected geometric astronomy to an inquiry into physical causes, although a general dynamics remained to be developed.",
 "Galileo Galilei": "Galileo's telescope observations challenged established arrangements of the heavens and renewed questions about the evidential authority of instruments. His methodological and physical arguments became entangled with theological and institutional judgments over when an astronomical hypothesis could be asserted as a truth about nature.",
 "Isaac Newton": "Newton's Principia offers a mathematical framework through which orbital paths, falling bodies and other phenomena become related. Its achievements were developed through learned networks, publication and debate, while Newton's own theological and metaphysical concerns remained part of his intellectual life.",
 "Georg Ernst Stahl": "Stahl's account connected combustion and the reduction of metallic calxes through a principle of combustibility. Its usefulness for relating familiar chemical transformations helps explain why the phlogiston framework remained attractive despite questions that later arose from increasingly precise mass accounting.",
 "Joseph Priestley": "Priestley's investigations of different kinds of air helped establish gases as objects of chemical inquiry. His work illustrates how the same experimental findings could be incorporated into a phlogiston account or reinterpreted within oxygen chemistry as the language of chemical composition changed.",
 "Antoine Lavoisier": "Lavoisier's research connected chemical reactions with the measurable contributions of gases and solids, reorganizing how chemists understood combustion and calcination. His success depended on apparatus, collaborators, academic institutions and shared terminology, and some associated theoretical claims were later revised.",
 "Marie-Anne Paulze Lavoisier": "Her illustrations and translations were important to the production and communication of chemical knowledge across linguistic and experimental settings. Her contributions illustrate how the chemical revolution depended on collaborative intellectual and practical labor extending beyond the celebrated author of its major treatises.",
 "John Dalton": "Dalton investigated how recurring proportions in compounds could be understood through combinations of discrete chemical units. His account created new problems of establishing atomic weights and formulas while providing an influential basis for the systematic study of chemical composition.",
 "Jean-Baptiste Lamarck": "Lamarck connected species transformation to adaptation, environmental conditions and the activity of organisms over time. His approach supplied an alternative account of biological change and remained relevant to disputes over heredity, even when the proposed general inheritance of acquired modifications faced growing criticism.",
 "Charles Darwin": "Darwin brought geographical distribution, variation, breeding and relationships among species into a historical account of descent with modification. Natural selection made differential reproduction central to adaptation, while the sources and mechanisms of hereditary variation remained important unresolved questions.",
 "Alfred Russel Wallace": "Wallace developed his evolutionary arguments through extensive collecting, observation and biogeographical comparison. His formulation of selection intersected with Darwin's work, showing how different fieldwork trajectories and scholarly networks could converge on a related explanatory problem.",
 "Gregor Mendel": "Mendel chose distinguishable characteristics, followed them through controlled crosses and interpreted the numerical patterns of inheritance. His work became influential within a later organization of genetic research that connected experimental hereditary factors to the study of broader evolutionary processes.",
 "Ronald Fisher": "Fisher's mathematical work helped demonstrate how numerous inherited factors could produce continuously varying traits and be studied through population statistics. His research contributed to the intellectual integration of previously divergent experimental and biometric approaches to heredity.",
 "Theodosius Dobzhansky": "Dobzhansky's research brought laboratory genetics into relation with variation in wild populations and the study of species formation. He helped build an evolutionary synthesis that linked hereditary transmission, population change and field biology while recognizing different evolutionary processes.",
 "John Snow": "Snow compared patterns of cholera exposure and mortality, particularly differences related to the organization of urban water supplies. His investigations demonstrate how local reports, population comparisons and knowledge of infrastructure can provide causal evidence even before a material disease agent is identified.",
 "Louis Pasteur": "Pasteur's laboratory investigations made microbial activity experimentally tractable through controlled comparisons of fermentation and contamination. His research also contributed to the development of specialized institutions and techniques connecting microbiology with medicine and other practical problems.",
 "Joseph Lister": "Lister applied microbial reasoning to surgical infection by reorganizing routines of treatment, hygiene and the management of wounds. Adoption required not simply agreement about disease mechanisms but changes in the practical coordination, skills and material conditions of hospital work.",
 "Robert Koch": "Koch developed procedures for distinguishing, cultivating and investigating particular microorganisms in connection with specific diseases. The resulting program strengthened disease-specific causal inquiry while helping establish specialized laboratory practices as resources for clinical and public health decisions.",
 "Sadi Carnot": "Carnot's idealized cycles connected the production of work to differences in temperature, giving investigators new criteria for evaluating engine performance. His case illustrates how important mathematical insights can survive the rejection of the material ontology originally used to articulate them.",
 "James Prescott Joule": "Joule's experiments related carefully measured mechanical and thermal changes through a quantitative equivalent. The work depended on precision apparatus and correction for exchanges of energy, strengthening the view that mechanical work and heat could be placed within a common accounting framework.",
 "Rudolf Clausius": "Clausius helped formulate the distinction between energy conservation and the directionality of thermal processes, introducing entropy as a central concept. His work connected engineering questions about heat engines to broader mathematical problems regarding equilibrium and irreversible transformation.",
 "James Clerk Maxwell": "Maxwell's kinetic investigations used probability distributions to connect the motion of many molecules to measurable properties of gases. His wider electromagnetic work similarly illustrates the explanatory possibilities of connecting diverse physical phenomena through mathematical relations, while posing new conceptual and experimental questions.",
 "Ludwig Boltzmann": "Boltzmann developed explanations of macroscopic thermal behavior through the statistics of microscopic configurations. His arguments intensified disputes about the relations among molecular mechanics, probability and irreversible processes, showing that new explanatory resources can open foundational problems as well as resolve others.",
 "Max Planck": "Planck sought a quantitative account of blackbody radiation and introduced discrete energy elements in the development of his radiation law. The subsequent development of quantum theory extended and reinterpreted these results through problems of atomic processes and the mathematical representation of physical quantities.",
 "Albert Einstein": "Einstein's work transformed the treatment of light, motion and gravitation while also questioning how quantum probabilities relate to physical reality. His contributions to quantum research illustrate how a physicist could help establish a theory's productive foundations while disputing aspects of its completeness.",
 "Niels Bohr": "Bohr connected quantized atomic structure to observed spectral regularities, later emphasizing experimental context and complementarity in interpreting quantum phenomena. His arguments about measurement and completeness remained central to disputes among physicists who accepted many of the formal theory's predictions.",
 "Werner Heisenberg": "Heisenberg reorganized the mathematical treatment of atomic processes around quantities associated with observable transitions. The resulting matrix mechanics and uncertainty relations challenged the unrestricted application of classical pictures, while raising ongoing questions about the relationship between formal prediction and physical interpretation.",
 "Erwin Schrödinger": "Schrödinger developed a mathematically powerful wave representation of atomic processes and its relationship to other quantum formulations. His later reflections on measurement highlighted the conceptual difficulties of applying the mathematical state to ordinary macroscopic objects and definite experimental outcomes.",
 "Max Born": "Born associated wave amplitudes with probabilities of measurement outcomes, contributing an interpretation that became central to quantum calculations. The statistical framework strengthened the relationship between quantum states and observations while leaving unresolved disagreements about what the state physically describes.",
 "Alfred Wegener": "Wegener drew on geographical fit, geological formations, fossils and paleoclimatic evidence to argue that continents had changed their relative positions. His proposal faced substantial criticism of its physical mechanism, illustrating why explanatory integration and the feasibility of a causal process can be judged separately.",
 "Arthur Holmes": "Holmes considered how heat and the long-term physical behavior of Earth's interior could sustain processes such as convection. His work supplied resources for considering possible mechanisms of large-scale geological change before ocean-floor observations made more comprehensive tests possible.",
 "Harry Hess": "Hess linked ridge formation, lateral movement of oceanic crust and recycling of older material within a dynamic account of the seafloor. These proposals helped connect observations of undersea structures with the broader problem of continental motion and later plate geometry.",
 "Marie Tharp": "Tharp's work transformed extensive bathymetric measurements into geographical representations that made the organization of the ocean floor newly intelligible. Her contribution highlights how cartography, collaboration, technical analysis and the unequal recognition of different kinds of scientific labor enter major theoretical developments.",
 "Frederick Vine": "Vine's work related alternating magnetic anomalies on the seafloor to records of changes in Earth's magnetic polarity. In collaboration with Matthews, he helped formulate a way of using magnetic patterns to test predictions of ocean-floor spreading.",
 "Drummond Matthews": "Matthews's research contributed to the connection between marine magnetic profiles and the history of geomagnetic reversals. The resulting interpretation made a distinctive prediction of seafloor spreading testable through independent observations, strengthening the emerging synthesis of global geological processes.",
 "Alan Turing": "Turing investigated the formal limits of computational procedures and considered how intelligent behavior might be evaluated through interaction. His work supplies distinct resources for questions about what machines can compute and how researchers classify success at tasks associated with thought.",
 "Claude Shannon": "Shannon's mathematical treatment of communication identifies ways of quantifying information without resolving the meaning of messages. The framework created powerful resources for analyzing transmission and uncertainty while opening questions about its relationship to semantic understanding and computation.",
 "John McCarthy": "McCarthy contributed to the formal articulation of artificial intelligence and to programming languages suited to symbolic manipulation. His work exemplifies an approach in which explicitly represented knowledge and operations become the basis for computational problem solving, alongside questions about how such representations are constructed.",
 "Frank Rosenblatt": "Rosenblatt investigated how trainable systems could learn classifications by adjusting parameters in response to examples. His research established important problems concerning the representational capacities, learning procedures and generalization of systems that were not entirely programmed through explicit symbolic rules.",
 "Geoffrey Hinton": "Hinton's contributions to learning algorithms and distributed representations helped establish influential approaches to training multilayer neural networks. Their development involved collaboration, changing computational resources and the growing availability of data, prompting new questions about the scope and reliability of learned capabilities.",
 "Aristotle": "His works helped define influential relationships among natural philosophy, logical demonstration and the investigation of living things. Later communities interpreted his arguments through their own philosophical and theological commitments, making Aristotelianism a family of historically evolving traditions rather than one fixed doctrine.",
 "Galen": "His investigations and syntheses became major resources for later medical education and debates over anatomy, physiology and treatment. The long circulation of Galenic medicine reflects continuing criticism and reinterpretation across diverse institutions rather than an unchanged acceptance of every original claim.",
 "Muhammad ibn Musa al-Khwarizmi": "The organization of algebraic calculation and astronomical techniques in his writing connects inherited mathematical resources to practical and learned problems. Its subsequent translation illustrates the importance of active interpretation and adaptation when mathematical procedures enter new scholarly contexts.",
 "Ibn Rushd (Averroes)": "His engagement with philosophical demonstration, interpretation and theological inquiry provided resources for later arguments over the authority and legitimate scope of natural philosophy. Those arguments developed differently in philosophical and religious communities reading his work in different languages.",
 "Muayyad al-Din al-Urdi": "Al-ʿUrḍī's mathematical constructions addressed difficulties in inherited planetary models while remaining embedded in collaborative observational and geometrical inquiry. They show how new techniques emerge through intellectual criticism within an already productive tradition of mathematical astronomy.",
 "Roger Bacon": "His investigations connect geometrical constructions of vision with physical questions about illumination and perception. His use of earlier optical writings exemplifies how translation can provide opportunities for locally distinctive philosophical arguments and technical developments.",
 "Witelo": "Witelo brought together mathematical principles and questions about visual processes in a work that became a significant resource for Latin optics. Its reception helped sustain debates about the relationship between geometrical representation, the physical propagation of light and visual experience.",
 "Christiaan Huygens": "Huygens's optical analysis treated the propagation of light through successive wavefronts, providing a mathematical way to account for several phenomena of reflection and refraction. Later researchers developed different wave theories rather than simply repeating his original physical account.",
 "Augustin-Jean Fresnel": "His work helped connect mathematically formulated expectations about interference and diffraction to experimental optical practice. The resulting arguments strengthened a quantitative wave program while leaving further problems about the underlying constitution and propagation of light.",
 "Aryabhata": "Aryabhata's writings give mathematical and astronomical procedures with their own conceptual and computational purposes, including problems concerning the representation of celestial motion. The tradition of commentary made these concise formulations a starting point for subsequent investigation and debate.",
 "Brahmagupta": "Brahmagupta contributed influential procedures for astronomical reckoning and mathematical operations, within a sustained intellectual tradition addressing practical and theoretical problems. The circulation of these resources beyond South Asia involved transformations of language, terminology and calculation.",
 "Jyeshthadeva": "The work is significant for articulating rationales through which advanced mathematical procedures could be explained and taught, rather than supplying numerical results alone. Such achievements need to be investigated within their documented local mathematical traditions, without presuming undocumented transmission to later European calculus.",
 "Dignaga": "Dignāga distinguished the roles of perception and inference in an account of warranted cognition and analyzed problems of conceptual classification and inferential relations. His work supplies a basis for understanding cross-school dispute over knowledge, language and the nature of objects.",
 "Dharmakirti": "Dharmakīrti elaborated relationships among perception, inference, signs and the reliability of cognition within Buddhist philosophical inquiry. His arguments became resources for continuing criticism and commentary across intellectual lineages that differed in their metaphysical and epistemological commitments.",
 "Gangesa": "Gaṅgeśa's work reorganizes inherited analytical questions through precise distinctions concerning relations, properties and justification. Navya-Nyāya subsequently becomes an important resource for systematic argumentation across several areas of South Asian scholarship, without eliminating differences among philosophical traditions.",
 "Shen Kuo": "Shen's writing draws connections among observation, mathematical reasoning, practical devices and the interpretation of natural phenomena. It also illustrates the role of learned inquiry in documenting and transmitting technical practices developed in settings beyond narrowly defined court astronomy.",
 "Bi Sheng": "The method of arranging reusable characters for printing offers a distinctive approach to textual reproduction. Its historical significance also concerns the relationships among craft techniques, written language, readers and the institutional arrangements through which such technologies become known and used.",
 "Xu Guangqi": "Xu's work demonstrates the collaboration and translation required to make mathematical resources useful within existing Chinese astronomical institutions. Comparative prediction and courtly responsibilities played an important role in determining how those resources were incorporated and evaluated.",
 "Matteo Ricci": "Ricci's engagement with Chinese scholars depended on adapting terminology, negotiating intellectual expectations and sustaining relationships across distinct religious and learned networks. The resulting mathematical translations illustrate co-production through the work of specific collaborators rather than straightforward transfer of a finished system.",
 "Johann Adam Schall von Bell": "Schall's work became intertwined with the institutional responsibilities of official calendrical astronomy across dynastic change. His role reflects the relationship among computational expertise, translation, political authorization and the contested authority of specialists situated within missionary and court networks.",
 "Inka khipu specialists": "The specialist work involved mastering material conventions for constructing and interpreting cord records in relation to practical tasks of accounting and coordination. Historical understanding of the broader range of encoded material depends on continuing research into surviving khipu and their institutional contexts.",
 "Egyptian scribal communities": "Training in writing, arithmetic and practical reckoning enabled specialized administrative activities to be carried out through repeatable procedures. Reconstructing these traditions requires recognizing that preserved written records represent the activities of particular communities rather than every form of Egyptian technical knowledge.",
 "Mesopotamian astronomical scribes": "The accumulated observations and computational practices of such communities made recurrent astronomical phenomena available to systematic comparison and prediction. Their work depended on institutional resources, specialist literacy and the long-term preservation and interpretation of records.",
 "Henry Oldenburg": "Oldenburg's work demonstrates how correspondence and publication shape the visibility, scrutiny and circulation of observations from different locations. Editorial practices contribute to defining how scientific claims are presented, appraised and made available to a learned readership.",
 "Tim Berners-Lee": "The organization of interconnected documents through openly specified protocols made distributed information easier to publish and navigate. Its subsequent development shows how a technical innovation depends on sustained standards work, institutional adoption and shared infrastructure."
};
 for(const p of KA_PEOPLE)if(biographies[p.name])p.bio+=' '+biographies[p.name];
}
