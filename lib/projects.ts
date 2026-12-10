export type ProjectImage = { src: string; alt: string; caption?: string; contain?: boolean }

export type Project = {
  id: string
  title: string
  summary: string
  description: string
  challenge: string
  approach: string
  outcome: string
  highlights: string[]
  tools: string[]
  tags: string[]
  images: ProjectImage[]
  context: string
  status: string
  facts?: [string, string][]
  configuration?: [string, string][]
  featured?: boolean
  github?: string
}

export const projects: Project[] = [
  {
    id: "edf-thrust-stand",
    title: "EDF Thrust Test Stand",
    summary: "An instrumented test rig for studying how thrust, rotational speed and electrical power relate in a 90 mm electric ducted fan.",
    description: "I designed, 3D-printed and assembled a mechanical test stand for a 90 mm electric ducted fan, sized for a projected 49 N thrust load. The goal is to collect synchronized measurements so I can compare operating points and identify abnormal sensor behaviour.",
    challenge: "The rig needs to measure small changes in thrust while accommodating a high-current electrical system. It also needs a consistent data format so measurements from different runs can be compared.",
    approach: "I designed the stand around a load cell and HX711 amplifier. Arduino handles the measurement channels, including RPM, voltage and current, with local display and serial output in the planned workflow. MATLAB is used for processing and visualizing the measurements and generating labelled synthetic sensor faults.",
    outcome: "The stand is assembled and the Arduino motor control and sensor acquisition code has been written. Wiring and testing are pending. MATLAB analysis and synthetic fault generation are in development. The next step is to calibrate the sensors, repeat baseline runs across operating points and compare the recorded thrust, RPM and electrical power. Those runs can then support development and validation of an anomaly-detection model.",
    highlights: [
      "Designed the mechanical rig and load-cell mounting arrangement.",
      "Developed the Arduino acquisition workflow for thrust and electrical measurements.",
      "Considered switching, wiring and protection for high-current operation.",
      "Structured the data pipeline for MATLAB analysis and future fault detection.",
    ],
    tools: ["SolidWorks", "Arduino", "HX711", "MATLAB"],
    tags: ["Aerospace", "Instrumentation", "Embedded systems"],
    images: [],
    context: "Independent project",
    status: "In development",
    facts: [["Fan diameter", "90 mm"], ["Measurement channels", "Thrust, RPM, voltage, current"]],
    configuration: [
      ["Propulsion", "QX-Motor 90 mm EDF, 1450 KV motor, 120 A ESC and 6S 22.2 V 5000 mAh LiPo"],
      ["Fixture", "Aluminium structural components and printed mounts, with provisions to resist fan torque"],
      ["Thrust measurement", "10 kg load cell and HX711 instrumentation amplifier"],
      ["Electrical and speed measurements", "INA226, ACS758 current sensor and an RPM channel"],
      ["Acquisition and analysis", "Arduino Uno, PWM, LCD and CSV logging, with MATLAB and Python in the data workflow"],
    ],
    featured: true,
    github: "https://github.com/shicks44/EDF_Test_Rig",
  },
  {
    id: "end-effector",
    title: "Rear Disk End Effector",
    summary: "A pneumatic lift-assist end effector designed to pick and place four rear brake discs at once.",
    description: "At Pow Engineering Group, I designed an end effector to handle four rear brake discs simultaneously. The tooling had to fit the client's handling operation and be practical to manufacture and assemble.",
    challenge: "The tooling needed to reach and hold the rotor through the required pick-and-place motion. The assembly also had to accommodate surrounding equipment and the constraints of fabrication.",
    approach: "I built and revised SolidWorks assemblies as the mechanical concept developed, checked how the tooling fit within the lift-assist assembly and supported design reviews. The work involved component selection and refining details for manufacturing.",
    outcome: "I gained experience taking client requirements through CAD, review and manufacturing considerations. The photos show the assembled tooling.",
    highlights: ["Modelled the end-effector assembly in SolidWorks.", "Revised the design in response to review feedback.", "Considered assembly, durability and fabrication in the design."],
    tools: ["SolidWorks", "Pneumatic systems", "Manufacturing drawings"],
    tags: ["Industrial tooling", "Mechanical design"],
    images: [
      { src: "/images/projects/rear_disk.jpg", alt: "Pneumatic end effector above a rack of brake rotors", caption: "Assembled tooling and the rotor rack used for pick and place." },
      { src: "/images/projects/end-effector-1.jpeg", alt: "Front view of the end-effector assembly" },
      { src: "/images/projects/end-effector-2.jpeg", alt: "Rear view of the end-effector assembly" },
    ],
    context: "Pow Engineering Group",
    status: "Assembled tooling",
  },
  {
    id: "shopping-cart-gokart",
    title: "Shopping Cart Go-Kart Build",
    summary: "A personal fabrication project that turned a shopping cart into a motorized go-kart.",
    description: "I used a shopping cart as the starting point for a motorized go-kart. That meant adapting a frame designed to carry groceries around the parts and loads of a small vehicle.",
    challenge: "The motor, drivetrain and steering all needed mounts on an irregular frame with limited room. The rider and drive loads had to be considered together.",
    approach: "I modified the frame, planned drivetrain mounts and load paths, and worked through the fit of the steering and drive components during fabrication and assembly.",
    outcome: "The project produced a running build and gave me hands-on experience with fit-up, frame modification and drivetrain integration.",
    highlights: ["Modified the frame for rider and drivetrain loads.", "Integrated the motor, drive components and steering.", "Used welding and fabrication to work around the original frame geometry."],
    tools: ["Welding", "Fabrication", "Mechanical assembly"],
    tags: ["Fabrication", "Mechanical systems"],
    images: [
      { src: "/images/projects/gokart-1.jpeg", alt: "Shopping cart go-kart in the workshop during fabrication" },
      { src: "/images/projects/gokart-2.jpeg", alt: "Detail of the go-kart steering assembly" },
    ],
    context: "Independent project",
    status: "Built",
  },
  {
    id: "cargo-lift",
    title: "Cargo Door Assist Mechanism",
    summary: "A pneumatic mechanism designed to reduce operator effort during a combined lift and rotation.",
    description: "I developed and revised CAD for a cargo door assist mechanism. The design had to support separate lifting and rotational motions while keeping the mechanism practical to fabricate.",
    challenge: "The mechanism needed about 810 mm of lift and 44 degrees of rotation for a load of approximately 130 lb. The stages had to work together within the available geometry, and revisions after fabrication had to account for parts that already existed.",
    approach: "I evaluated linkage geometry and force paths in SolidWorks and used front and rear views to check the fit of the assembly through its two motions. The revisions balanced the intended motion against fabrication and fit constraints.",
    outcome: "The work documented a two-stage mechanism and gave me experience revising a design around real fabrication constraints.",
    highlights: ["Developed and refined the SolidWorks assembly.", "Evaluated linkage geometry and load paths.", "Considered fit and motion when revising the design."],
    tools: ["SolidWorks", "Pneumatic actuation", "Linkage geometry"],
    tags: ["Mechanical design", "Pneumatics"],
    images: [
      { src: "/images/projects/lift_1.jpg", alt: "Front CAD view showing the cargo door and lift column", contain: true },
      { src: "/images/projects/lift_2.jpg", alt: "Rear CAD view of the cargo door mechanism and linkage", contain: true },
    ],
    context: "Mechanical design project",
    status: "Design iterations",
    facts: [["Approximate lift", "810 mm"], ["Approximate rotation", "44°"]],
  },
  {
    id: "whistle-aid",
    title: "Assistive Whistle Detection System",
    summary: "An ESP32 prototype that alerts deaf and hard-of-hearing hockey players to a whistle through vibration.",
    description: "Our team developed an assistive prototype that pairs whistle detection with wearable haptic feedback. The aim was to give players a way to receive a referee's whistle cue in a noisy rink.",
    challenge: "The system needed to separate whistle-like signals from background noise and send an alert quickly enough to be relevant during play.",
    approach: "I worked on signal detection logic, hardware integration and testing. The prototype uses ESP32-based electronics, filtering and wireless communication to deliver a vibration alert.",
    outcome: "The prototype demonstrated the signal-to-vibration workflow. Testing in noisy environments helped us assess false triggers.",
    highlights: ["Built and integrated ESP32-based prototype electronics.", "Implemented filtering to reduce false triggers.", "Integrated vibration feedback and tested the system under noisy conditions."],
    tools: ["ESP32", "Signal processing", "Wireless communication", "Haptics"],
    tags: ["Embedded systems", "Accessibility"],
    images: [
      { src: "/images/projects/whistle-1.png", alt: "Two padded wearable components for the whistle alert prototype" },
      { src: "/images/projects/whistle-2.png", alt: "Annotated photos of the whistle detection prototype electronics", contain: true },
      { src: "/images/projects/whistle_aid.jpg", alt: "Second annotated view of the whistle detection hardware", contain: true },
    ],
    context: "Team project",
    status: "Prototype",
  },
  {
    id: "electricity-demand-forecasting",
    title: "Electricity Demand Forecasting",
    summary: "Compared seven neural architectures to forecast Germany’s electricity demand one day ahead.",
    description: "Our AISE 4010 team used hourly electricity load data from Open Power System Data to forecast the next 24 hours. The models used the previous week of load data and calendar features.",
    challenge: "Forecasts had to improve on a weekly seasonal baseline while keeping validation and test data in chronological order.",
    approach: "I compared seven neural architectures using PyTorch and Hyperband. The team compared models on the same chronological split and selected the final model using the validation set.",
    outcome: "The team’s selected Transformer achieved 2.55% test mean absolute percentage error (MAPE) and 47% lower root mean square error (RMSE) than the weekly seasonal baseline.",
    highlights: ["Compared seven neural network architectures.", "Used PyTorch and Hyperband to evaluate model configurations."],
    tools: ["Python", "PyTorch", "Hyperband", "Time-series evaluation"],
    tags: ["Machine learning", "Time series"],
    images: [],
    context: "AISE 4010 team project",
    status: "Completed coursework",
    facts: [["Test MAPE", "2.55%"], ["Test RMSE vs. weekly baseline", "47% lower"]],
    github: "https://github.com/shicks44/AISE-4010-Section3-Group1",
  },
]

export const projectsById: Partial<Record<string, Project>> = Object.fromEntries(
  projects.map(project => [project.id, project])
)

export const featuredProject = projects.find(project => project.featured) ?? projects[0]
