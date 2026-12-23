// Loaded after projects.js and before main.js. Keep the four existing cards unchanged.
(() => {
  const id = new URLSearchParams(location.search).get('id');
  const home = document.getElementById('projectGrid');
  if (!home && !['shaft', 'suspension'].includes(id)) return;

  const drive = (file, caption) => ({src: 'assets/drive/' + file, caption});
  const arm = (file, caption) => ({src: 'assets/arm/image' + file, caption});
  const sheet = (name, caption) => drive(name + '.png', 'Excel · ' + caption);
  const section = (k, heading, text, media = []) => ({k, heading, text, media});

  const shaft = {
    id: 'shaft', n: '05', tag: 'Machine design · Independent project',
    title: 'Motor-to-sprocket drive assembly',
    subtitle: 'How do you transmit 1,372 N·m through a fixed mounting block without asking the motor bearings to carry the chain pull?',
    cover: 'assets/drive/1.webp',
    summary: 'I designed the shaft and bearing housing, then checked 12 shaft sections for yielding and fatigue. Different features governed each case.',
    role: 'Shaft and housing design, bearing selection, CAD and analytical verification',
    status: 'Design study completed · FEA and physical testing pending',
    stats: [['125 rpm','Operating speed'],['24.33 kN','Peak radial chain load'],['12','Shaft sections checked'],['4.47 kg','Calculated housing mass']],
    tools: ['SOLIDWORKS','Excel','Free-body diagrams','Bearing selection','Goodman fatigue analysis','Fits and tolerances','Design for machining'],
    sections: [
      section('01 / Layout','Where the chain load goes',[
        'The motor, mounting block and sprocket position were fixed. I compared three bearing layouts and chose two bearings inside a one-piece housing. That kept the sprocket accessible for service and gave the chain load a path back to the mounting block.',
        'I eliminated a separate coupling by designing a blind female spline into the shaft. Torque travels through the spline and out through a key. The two bearings transfer radial load into the housing.'
      ],[
        drive('3.webp','Assembly section with the motor on the left and overhung sprocket on the right.'),
        drive('4.webp','The internal spline mates directly with the motor. The opposite end carries the sprocket keyway.'),
        sheet('concept','I scored the dual-bearing layout 4.30 out of 5 against six weighted criteria.')
      ]),
      section('02 / Loads','Why the outer bearing sees more than the chain pull',[
        'At peak torque I divided 12,145 in·lbf by the 2.22 in pitch radius to get 24.33 kN of chain pull, assuming zero slack-side tension. I also checked a transient with 1.5 times the torque and a 10% slack-to-tight tension ratio. That raised the radial load to 44.61 kN.',
        'The sprocket sits 40.23 mm beyond bearing B. With a 99.84 mm bearing span, moment balance gives opposing peak reactions of 9.81 kN at A and 34.14 kN at B. That difference drove my bearing selection.'
      ],[
        drive('6.webp','The 6212 ball bearing locates the shaft. The NU 2212 ECP roller bearing carries the larger reaction and allows axial movement internally.'),
        drive('7.webp','The housing combines both bearing seats and mounting flanges in one machined part.'),
        sheet('loads','Torque, slack tension and duty assumptions for the final geometry.'),
        sheet('bearing','Calculated L10 lives of 43,463 and 32,533 rotating hours exceeded my 10,000-hour target under the assumed duty cycle.')
      ]),
      section('03 / Shaft strength','The keyway and the groove told different stories',[
        'I checked each journal, shoulder, groove and keyway section under combined bending and torsion. I replaced the inboard sprocket retaining groove with an integral shoulder to remove one reduced section. The inboard end of the keyway still governed static strength, with a von Mises stress of 306 MPa at peak load and 461 MPa in the transient.',
        'As the shaft turns under a steady chain pull, a point on its surface cycles between tension and compression. I combined alternating bending with mean torsion in a modified Goodman check, correcting the endurance limit for surface finish, size and reliability. The inboard groove at bearing B governed rotating fatigue.'
      ],[
        drive('5.webp','Keyway runout, shoulder and remaining outboard retaining groove.'),
        sheet('static','Across 12 sections, the minimum static safety factor was 2.25 at peak torque and 1.49 in overload.'),
        sheet('fatigue','At the B groove the Goodman factor was 1.63 in normal rotation and 1.22 at peak. The separate start-stop check was lowest at the keyway, at 1.15.'),
        sheet('stiffness','A simplified beam and torsion estimate gave 0.040 mm peak sprocket deflection and 0.43° of twist.')
      ]),
      section('04 / Materials','Where aluminum made sense',[
        'I screened four shaft materials at the same geometry. Both aluminum options fell short of my peak static target of 2.0. I used prehardened 4140 for the design and kept quenched and tempered 4340 as an option for the transient case.',
        'The housing was a better place to save weight. Changing from 1045 steel to 6061-T6 reduced its calculated mass from 12.99 to 4.47 kg. I planned to turn the coaxial bores first, then mill the flange outlines and mounting holes.'
      ],[
        sheet('material','Shaft mass, material strength and static margins at fixed dimensions.'),
        sheet('housing','The aluminum housing retained a calculated global transient safety factor of 3.87.')
      ]),
      section('05 / Interfaces','Checking what holds the assembly together',[
        'I checked spline tooth shear and flank pressure, then used the straight engagement length of the key to estimate shear and bearing stresses. At the mounting block I combined bolt tension and shear and checked the flange separately for bending.'
      ],[
        sheet('fit','Spline engagement and the worst-case axial clearance stack.'),
        sheet('key','The specified key material gave a transient safety factor of 2.08.'),
        sheet('bolts','For horizontal chain pull, the transient factors were 2.64 for the block bolts and 2.10 for flange bending.')
      ]),
      section('06 / Drawing','From the model to the lathe',[
        'I specified two 60 mm journals with different fits. The k6 seat locates the ball bearing’s inner ring, while the tighter m6 fit helps keep the more heavily loaded roller bearing’s inner ring from creeping on the shaft.',
        'I planned to turn the journals, shoulders and grooves on a lathe, mill the keyway and use EDM for the blind 14-tooth spline. The section view shows how much material separates the bottom of the spline bore from the keyed end.'
      ],[drive('drawing.png','Sprocket drive shaft · DR-001, Rev 00. Open the original PDF ↗')]),
      section('07 / Next iteration','What I would change before machining',[
        'The bearing life estimates cleared my target, but shaft fatigue and overload still fell short of 2.0. I would revise the groove and keyway radii, check local stresses with a converged FEA mesh and confirm the duty cycle before choosing a higher-strength steel.',
        'I would also resolve the possible 0.61 mm spline interference at maximum motor shaft extension and check the outboard retainer against the actual chain and connecting link.'
      ])
    ]
  };
  PROJECTS.push(shaft);
  if (home) return;

  const suspension = PROJECTS.find(p => p.id === 'suspension');
  if (id === 'suspension' && suspension) {
    Object.assign(suspension, {
      title: 'An alternative front suspension for Michigan Baja Racing',
      subtitle: 'We kept hitting the lower wishbone on obstacles. For my senior capstone, our five-person team explored what it would take to remove it.',
      cover: 'assets/arm/image37.png',
      role: 'H-arm CAD, wheel-load analysis, simulation, arm and upright FEA, and verification planning',
      status: 'Capstone completed · Full-scale motion prototype',
      stats: [['≈19%','More wheel travel in the geometry study'],['+2.2 in','Ground clearance in CAD'],['4','Simulated load cases'],['1:1','Printed articulation prototype']],
      tools: ['Siemens NX','MATLAB','Wheel force transducers','CarSim','SuspensionSim','HyperMesh','Finite element analysis','FDM prototyping'],
      sections: [
        section('01 / Concept','Giving the driveshaft a second job',[
          'Drivers and team leads wanted more clearance and steering room without a new frame. We explored about 80 ideas and scored 15 against performance, integration and development risk.',
          'Our upper H-arm guides the upright through a universal joint. A fixed-length driveshaft carries torque and acts as the lower camber link. Removing the wishbone opened up space under the car, but it also sent axial force toward the gearbox.'
        ],[arm('91.png','The upper arm, upright and driveshaft share the job of locating the wheel.')]),
        section('02 / CAD','Moving the shock mount',[
          'I modeled the upper arm in Siemens NX. On our first bent-tube design, the shock loaded long, unsupported tabs. I moved to a nonplanar layout with straight tubes, shortening the tabs and making the arm easier to fabricate.',
          'Steering at full droop exposed a second constraint. I offset the connecting tube to clear the tie rod. We also aligned the upper joint ears with the upright ears at ride height to gain articulation.'
        ],[
          arm('95.png','First iteration with a bent tube and welded shock tabs.'),
          arm('99.png','Revised arm with straight tubes and a shorter shock mount.'),
          arm('77.png','Tie-rod clearance at full droop with the wheel steered outward.'),
          arm('106.png','The revised upright integrates the brake caliper and steering attachment features.')
        ]),
        section('03 / Wheel loads','Starting with measured wheel forces',[
          'I used MATLAB to compare the two architectures under the same recorded wheel forces and moments. Three force balances and three moment balances gave me the upper joint reactions, its constrained moment and the axial loads in the tie rod and driveshaft.',
          'Those measurements came from the double-wishbone car. I used them for an initial comparison and helped develop independent hand calculations for braking, cornering, a six-foot drop and a curb strike.'
        ],[
          {src:'assets/arm/wft-upper-reaction.jpg',caption:'Two critical events from the preliminary wheel force transducer analysis. Both curves are calculated joint reactions.'},
          {src:'assets/arm/wft-tie-rod.jpg',caption:'Estimated tie-rod force for the original and proposed geometry under the recorded wheel loads.'}
        ]),
        section('04 / Simulation','From a full-car maneuver to a joint load',[
          'I worked with Dr. Robert Nisonger to build a custom SuspensionSim template for the upper universal joint and axially constrained driveshaft. I recreated the four events in our CarSim vehicle model and transferred the procedures to SuspensionSim.',
          'I processed the resulting force and moment histories in MATLAB to identify critical loads for the component analyses. This let us account for vehicle load transfer during each event.'
        ],[
          {video:'assets/arm/h-arm-suspensionsim.mp4',caption:'The custom H-arm model moving through its travel in SuspensionSim.'},
          arm('27.png','SuspensionSim model and output curves for the custom front corner.')
        ]),
        section('05 / Structural analysis','Checking the revised arm and upright',[
          'I ran FEA on the H-arm and upright. For the arm I constrained translation at the frame and shock mounts and applied the joint forces and moment. For the upright I supported the spindle interface and loaded the upper joint and tie rod.',
          'The drop governed the arm. With tube wall thickness increased from 0.065 to 0.095 in, the final model predicted 354 MPa against a 362 MPa allowable. Our hand estimate was 336 MPa. The curb strike governed the upright at 395 MPa against 400 MPa.'
        ],[
          arm('11.png','Upper arm under the simulated six-foot landing.'),
          arm('44.png','Upright under curb impact.'),
          arm('38.png','The team’s final stress comparison. All five components stayed below their respective allowables across the four simulated cases.')
        ]),
        section('06 / Verification','Checking the geometry at full scale',[
          'I wrote the verification plan and test procedures. Our team printed the assembly in PETG and mounted it on an aluminum extrusion fixture so we could cycle the wheel through bump, droop and steering while watching the joints for binding.',
          'Our geometry study showed about 19% more travel and 2.2 inches of additional clearance over MBR36. The printed assembly demonstrated unloaded motion and fit. Its plastic parts could not reproduce the loads of a landing.'
        ],[
          arm('47.jpg','One end of the prototype’s vertical travel.'),arm('10.jpg','The opposite travel limit on the same fixture.'),
          arm('70.jpg','Steering articulation in one direction.'),arm('6.jpg','Opposite steering lock with the upper joint articulated.')
        ]),
        section('07 / Lessons and future work','What I’d test next',[
          'Removing one arm changed the job of almost every part around it. The extra clearance came with a 2.3 lb increase in estimated unsprung mass. I’d explore a drag link to carry longitudinal loads and a thrust bearing to protect the gearbox.',
          'My next step would be to instrument a metal assembly, compare measured joint loads with SuspensionSim and run an endurance test. We still need those checks before the team can judge competition readiness.'
        ])
      ]
    });
  }

  // Only enhance the two requested pages. Existing project templates remain in use.
  document.addEventListener('DOMContentLoaded', () => {
    const root = document.getElementById('projectPage');
    if (!root) return;
    root.classList.add('study');
    const style = document.createElement('style');
    style.textContent = `
      .study .project-cover img{object-fit:contain;background:white}
      .study .figure img{object-fit:contain;background:white}
      .study .figures>.figure:last-child:nth-child(odd),.study .figure-video{grid-column:1/-1}
      .study .figure-video+figure{grid-column:1/-1}
      .study .figure-video video{width:100%}
      .study details{margin:20px 0 0;border-block:1px solid var(--line);padding:14px 0}
      .study summary{color:var(--accent);cursor:pointer;font-weight:600}
      .study summary:hover{text-decoration:underline}
      .study details .figure{margin:16px 0}
      .study details .figure img{max-height:none}
      .study .figure a{display:block;position:relative;cursor:zoom-in}
      .study .figure a:has(img):after{content:'↗';position:absolute;right:6px;bottom:6px;border-radius:50%;background:#152323dc;color:white;width:28px;text-align:center;line-height:28px}
      .study .figure a:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
      .study .project-title-area h1{font-size:clamp(2.25rem,4vw,4.6rem);overflow-wrap:anywhere}
      .study .stat strong{font-size:clamp(1.3rem,2.4vw,2rem)}
      .study .project-hero>*{min-width:0}
      @media(max-width:640px){.study .crumb span{display:none}.study .eyebrow{letter-spacing:.03em}}
    `;
    document.head.append(style);
    const labels = ['Concept scoring','Loads and bearing life','Static strength, fatigue and stiffness','Shaft and housing materials','Splines, keys and bolts'];
    root.querySelectorAll('.project-section-body').forEach((body, index) => {
      const figures = body.querySelector('.figures');
      if (!figures) return;
      const calculations = [];
      for (const img of figures.querySelectorAll('img')) {
        const link = document.createElement('a');
        const drawing = img.src.endsWith('/drive/drawing.png');
        link.href = drawing ? 'assets/drive/Shaft_DR-001.pdf' : img.src;
        link.target = '_blank';
        link.rel = 'noopener';
        link.title = drawing ? 'Open original drawing PDF' : 'Open full-size figure in a new tab';
        img.before(link);
        link.append(img);
        if (drawing) {
          const caption = img.closest('figure').querySelector('figcaption');
          const pdf = link.cloneNode(false);
          pdf.textContent = caption.textContent;
          pdf.style.display = 'inline';
          caption.replaceChildren(pdf);
        }
        if (!drawing && img.src.includes('/drive/') && img.src.endsWith('.png')) calculations.push(img.closest('figure'));
      }
      if (!calculations.length) return;
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = 'View Excel calculations · ' + labels[index];
      details.append(summary, ...calculations);
      figures.after(details);
      if (!figures.childElementCount) figures.remove();
    });
  });
})();
