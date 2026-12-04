window.RESEARCH_DATA = {
  "projects": [
    {
      "id": "agri-bt",
      "title": "AGRI-BT",
      "category": "language",
      "eyebrow": "Language-guided greenhouse robotics",
      "status": "Published · 2026",
      "summary": "I developed a language-to-behaviour-tree pipeline for greenhouse tasks, including dataset construction, CodeLlama-7B adaptation and ROS 2 integration. The system connects validated plans to predefined robot capabilities and was evaluated on a TIAGo Pro in a real greenhouse.",
      "details": [
        "Built a 1,187-pair instruction-to-behaviour-tree dataset and adapted CodeLlama-7B using LoRA/rsLoRA. Integrated plan execution with ROS 2, BehaviorTree.CPP and Nav2.",
        "Deployed TIAGo Pro in a real greenhouse after laboratory trials, integrating navigation, RGB-D inspection, visual and tactile sensing, and manipulation.",
        "In a pre-specified manual review, 50 of 59 plans met the complete task contract. The schema gate rejected seven of nine incorrect plans and admitted two.",
        "On an RTX 4090, Q4 GGUF inference reduced model size by 69.7% and median latency from 3.71 s to 1.96 s relative to F16, with a measured output-quality trade-off."
      ],
      "keyPoints": [
        "1,187 instruction–behaviour-tree pairs",
        "Real greenhouse deployment",
        "50/59 plans met the complete task contract"
      ],
      "tags": [
        "LLMs",
        "Behaviour trees",
        "ROS 2",
        "TIAGo Pro",
        "LoRA"
      ],
      "video": null,
      "relatedPublicationIds": [
        "j1"
      ],
      "image": "media/agri-bt-workflow.webp",
      "imageAlt": "AGRI-BT research workflow from human instructions and multimodal data to robot execution and greenhouse validation",
      "imageFit": "contain",
      "images": [
        {
          "src": "media/agri-bt-workflow.webp",
          "alt": "AGRI-BT research workflow from human instructions and multimodal data to robot execution and greenhouse validation",
          "caption": "Research workflow: data collection, perception skills, language-to-action planning, deployment, and validation."
        }
      ],
      "videos": [
        {
          "type": "file",
          "src": "media/greenhouse-demonstration.mp4",
          "featured": true,
          "poster": "media/greenhouse-demonstration-poster.jpg",
          "title": "Robot demonstration in the greenhouse",
          "caption": "TIAGo Pro operating among greenhouse crops."
        },
        {
          "type": "file",
          "src": "media/agri-bt-navigation.mp4",
          "poster": "media/agri-bt-navigation-poster.jpg",
          "title": "Greenhouse navigation in simulation",
          "caption": "Robot and navigation-map views in the simulated greenhouse."
        },
        {
          "type": "file",
          "src": "media/agri-bt-simulation.mp4",
          "poster": "media/agri-bt-simulation-poster.jpg",
          "title": "Simulated greenhouse environment",
          "caption": "A second view of the greenhouse simulation and navigation environment."
        }
      ]
    },
    {
      "id": "humaripe",
      "title": "HumaRipe",
      "category": "perception",
      "eyebrow": "Vision–tactile fruit assessment",
      "status": "Manuscript in preparation",
      "summary": "I developed a robotic tomato-assessment capability combining visual target screening with bilateral GelSight sensing. The work includes controlled palpation, acquisition checks, retry and safe retraction, together with penetrometer measurements and a robot tactile archive for firmness evaluation.",
      "details": [
        "Implemented visual screening followed by controlled palpation with bilateral GelSight sensing, including acquisition checks, retry and safe retraction.",
        "Integrated RealSense RGB-D, GelSight, TF and ROS bags. Established a 504-fruit penetrometer study and a separate 117-fruit robot tactile archive.",
        "Firmness regression achieved R² = 0.55 on 107 screened fruits using grouped five-fold validation."
      ],
      "keyPoints": [
        "Visual screening and bilateral GelSight",
        "Separate 504-fruit and 117-fruit studies",
        "R² = 0.55 on 107 screened fruits"
      ],
      "tags": [
        "Vision–tactile sensing",
        "GelSight",
        "Mobile manipulation",
        "Ripeness assessment"
      ],
      "video": null,
      "relatedPublicationIds": [
        "p1"
      ],
      "image": "media/humaripe-framework.webp",
      "imageAlt": "HumaRipe visual and tactile assessment workflow beside human fruit assessment methods",
      "imageFit": "contain",
      "images": [
        {
          "src": "media/humaripe-framework.webp",
          "alt": "HumaRipe visual and tactile assessment workflow beside human fruit assessment methods",
          "caption": "HumaRipe workflow: navigate to the inspection point, identify the fruit, and acquire tactile measurements."
        }
      ],
      "videos": [
        {
          "type": "file",
          "src": "media/humaripe-demonstration.mp4",
          "poster": "media/humaripe-demonstration-poster.jpg",
          "title": "HumaRipe laboratory demonstration",
          "caption": "Robot operation alongside camera, tactile sensing, and software views."
        }
      ]
    },
    {
      "id": "haptic-teleoperation",
      "title": "Haptic agricultural teleoperation",
      "category": "haptics",
      "eyebrow": "Haptic feedback for supervised manipulation",
      "status": "Submitted · under revision",
      "summary": "I contributed proximity- and tactile-to-haptic mappings, software integration and experimental analysis for supervised agricultural manipulation. A laboratory comparison evaluated haptic assistance against vision-only feedback across 36 executions, with 17/18 and 11/18 successful executions, respectively.",
      "details": [
        "Mapped proximity and tactile measurements to haptic cues and contributed to software integration and experimental analysis.",
        "Across 36 laboratory executions, haptic assistance achieved 17/18 successes compared with 11/18 using vision-only feedback."
      ],
      "keyPoints": [
        "Proximity/tactile-to-haptic mappings",
        "17/18 haptic-assisted successes",
        "11/18 vision-only successes"
      ],
      "tags": [
        "Teleoperation",
        "Haptic feedback",
        "Human–robot interaction",
        "Experiments"
      ],
      "video": null,
      "relatedPublicationIds": [
        "s2"
      ],
      "image": "media/haptic-framework.webp",
      "imageAlt": "Haptic teleoperation framework with proximity and tactile feedback alongside the leader-follower laboratory setup",
      "imageFit": "contain",
      "images": [
        {
          "src": "media/haptic-framework.webp",
          "alt": "Haptic teleoperation framework with proximity and tactile feedback alongside the leader-follower laboratory setup",
          "caption": "Supervised manipulation, pre-contact proximity cues, and post-contact tactile feedback."
        }
      ],
      "videos": [
        {
          "type": "file",
          "src": "media/haptic-teleoperation.mp4",
          "poster": "media/haptic-teleoperation-poster.jpg",
          "title": "Haptic agricultural teleoperation",
          "caption": "Laboratory demonstration of leader-follower manipulation with haptic guidance."
        }
      ]
    },
    {
      "id": "hapti-harvest",
      "title": "Hapti-Harvest",
      "category": "haptics",
      "eyebrow": "Learning from human demonstrations",
      "status": "Submitted to ICRA 2027",
      "summary": "Hapti-Harvest studies contact-aware tomato harvesting using a diffusion policy guided by haptic demonstrations. My contributions include haptic teleoperation, demonstration data collection, robot integration, experiments and manuscript writing.",
      "details": [
        "Contributed haptic teleoperation and demonstration data for a diffusion policy for contact-aware tomato harvesting.",
        "Contributed to robot integration, experiments and manuscript writing."
      ],
      "keyPoints": [
        "Haptic demonstration collection",
        "Diffusion-policy learning",
        "Robot integration and experiments"
      ],
      "tags": [
        "Diffusion policies",
        "Imitation learning",
        "Contact-aware manipulation",
        "Tomato harvesting"
      ],
      "video": null,
      "relatedPublicationIds": [
        "s4"
      ],
      "image": "media/hapti-harvest-poster.jpg",
      "imageAlt": "Hapti-Harvest presentation showing haptic demonstration collection",
      "imageFit": "contain",
      "videos": [
        {
          "type": "file",
          "src": "media/hapti-harvest.mp4",
          "poster": "media/hapti-harvest-poster.jpg",
          "title": "Hapti-Harvest project presentation",
          "caption": "Haptic demonstration collection and contact-aware harvesting execution."
        }
      ]
    },
    {
      "id": "witr",
      "title": "WITR",
      "category": "control",
      "eyebrow": "Whole-body mobile manipulation",
      "status": "Submitted to ICRA 2027",
      "summary": "I co-authored WITR, an anytime planner for long-horizon mobile bimanual manipulation. It reuses information from failed motions and refines whole-body configurations to improve planning success and efficiency, with evaluation in simulation and on a physical TIAGo Pro.",
      "details": [
        "Across the simulation benchmarks, endpoint failure attribution increased the aggregate solve rate from 70.8% to 95.8%. A pre-IK gate avoids unnecessary inverse-kinematics calls during refinement."
      ],
      "keyPoints": [
        "Whole-body transition refinement",
        "Mobile bimanual manipulation"
      ],
      "tags": [
        "Whole-body control",
        "Bimanual manipulation",
        "Mobile robotics"
      ],
      "video": null,
      "relatedPublicationIds": [
        "s3"
      ],
      "image": "media/witr-framework.webp",
      "imageAlt": "Mobile bimanual robot and diagrams comparing transition refinement paths",
      "imageFit": "contain",
      "images": [
        {
          "src": "media/witr-framework.webp",
          "alt": "Mobile bimanual robot and diagrams comparing transition refinement paths",
          "caption": "Whole-body transition refinement for manipulation tasks involving grasp, transport, and release."
        }
      ],
      "videos": [
        {
          "type": "file",
          "src": "media/witr-demonstration.mp4",
          "poster": "media/witr-demonstration-poster.jpg",
          "title": "WITR project presentation",
          "caption": "Simulated manipulation tasks, method overview, and project results."
        }
      ]
    },
    {
      "id": "plant-perception",
      "title": "Plant perception and precision spraying",
      "category": "perception",
      "eyebrow": "CLIP-LLM and BLIP-LLM",
      "status": "Published, in press and under review",
      "summary": "I adapted CLIP and BLIP-2 for plant-disease perception and developed language–perception integration for greenhouse management. The research includes CLIP-LLM, BLIP-LLM and a review of the perception-to-actuation pipeline for disease detection and precision spraying.",
      "details": [
        "Adapted CLIP and BLIP-2 for plant-disease perception and integrated language-based decisions with agricultural robotics research.",
        "BLIP-2 achieved 88.51% accuracy and 80.00% macro-F1 on 2,141 source-independent cassava test images."
      ],
      "keyPoints": [
        "2,141 source-independent test images",
        "88.51% accuracy with BLIP-2",
        "80.00% macro-F1"
      ],
      "tags": [
        "CLIP",
        "BLIP-2",
        "Vision–language models",
        "Plant disease",
        "Precision spraying"
      ],
      "video": null,
      "relatedPublicationIds": [
        "c1",
        "b1",
        "s1"
      ],
      "image": "media/precision-spraying-framework.webp",
      "imageAlt": "Precision spraying concept connecting plant disease perception, a depth camera, flow control, and a solenoid valve",
      "imageFit": "contain",
      "images": [
        {
          "src": "media/precision-spraying-framework.webp",
          "alt": "Precision spraying concept connecting plant disease perception, a depth camera, flow control, and a solenoid valve",
          "caption": "Perception and flow-control components of the precision spraying system."
        }
      ],
      "videos": [
        {
          "type": "file",
          "src": "media/precision-sprayer-animation.mp4",
          "poster": "media/precision-sprayer-animation-poster.jpg",
          "title": "Precision sprayer mechanism animation",
          "caption": "CAD animation of the pan-and-tilt sprayer assembly."
        }
      ]
    },
    {
      "id": "robust-control",
      "title": "Robust control and robot reliability",
      "category": "control",
      "eyebrow": "Observers, interaction and collision detection",
      "status": "Published research · 2021–2026",
      "summary": "My work applies perturbation-observer methods to manipulator control, collision detection and obstacle avoidance. I am first author on reduced-dynamics control of a compliant manipulator and co-author on impedance-control, trajectory-tracking and human-in-the-loop knee-exoskeleton torque-control studies.",
      "details": [
        "First author on compliant-manipulator control using reduced dynamics and a sliding perturbation observer.",
        "Studied six-DOF manipulator control, sensorless collision detection and artificial-potential-field obstacle avoidance.",
        "Co-authored studies on impedance control, high-payload trajectory tracking, robot dynamics and adaptive torque control for human-in-the-loop knee exoskeletons."
      ],
      "keyPoints": [
        "Reduced-dynamics compliant control",
        "Sensorless collision detection",
        "Impedance and exoskeleton torque control"
      ],
      "tags": [
        "Sliding perturbation observers",
        "Robust control",
        "Impedance control",
        "Obstacle avoidance"
      ],
      "video": null,
      "relatedPublicationIds": [
        "j2",
        "j4",
        "j5",
        "j6",
        "j7",
        "c2",
        "c3",
        "c4"
      ],
      "image": "media/control-manipulator.webp",
      "imageAlt": "Two-link compliant manipulator with variable-stiffness actuators",
      "imageFit": "contain",
      "images": [
        {
          "src": "media/control-manipulator.webp",
          "alt": "Two-link compliant manipulator with variable-stiffness actuators",
          "caption": "Compliant manipulator experimental platform."
        },
        {
          "src": "media/control-actuator-dynamics.webp",
          "alt": "Variable-stiffness actuator modules and two-link manipulator dynamics diagram",
          "caption": "Actuator structure and manipulator dynamics."
        },
        {
          "src": "media/control-observer-framework.webp",
          "alt": "Feedback control diagram with PID and a sliding perturbation observer",
          "caption": "Manipulator control framework using a sliding perturbation observer."
        },
        {
          "src": "media/control-exoskeleton-hardware.webp",
          "alt": "Knee exoskeleton hardware and real-time control components",
          "caption": "Knee exoskeleton experimental hardware and control components."
        },
        {
          "src": "media/control-exoskeleton-framework.webp",
          "alt": "Robust sliding controller and sliding perturbation observer in an exoskeleton torque-control diagram",
          "caption": "Observer-based exoskeleton control framework."
        }
      ]
    },
    {
      "id": "reactor-simulator",
      "title": "Reactor-dismantling simulation and teleoperation",
      "category": "control",
      "eyebrow": "Graduate research at Pusan National University",
      "status": "Research experience · 2020–2023",
      "summary": "At Pusan National University, I developed an eight-DOF reactor-dismantling simulator in MATLAB/Simulink and Simscape Multibody. The simulator includes kinematics, dynamics, trajectory tracking and obstacle interaction. I also worked on haptic teleoperation with the Neuromeka Indy7.",
      "details": [
        "Implemented kinematics, dynamics, trajectory tracking and obstacle interaction for an eight-DOF reactor-dismantling simulator using MATLAB/Simulink and Simscape Multibody.",
        "Worked on Neuromeka Indy7 haptic teleoperation in the Measurement and Control Laboratory."
      ],
      "keyPoints": [
        "Eight-DOF simulator",
        "Kinematics, dynamics and tracking",
        "Neuromeka Indy7 teleoperation"
      ],
      "tags": [
        "MATLAB",
        "Simulink",
        "Simscape Multibody",
        "Haptic teleoperation"
      ],
      "video": null,
      "relatedPublicationIds": [],
      "image": "media/reactor-simulator.webp",
      "imageAlt": "Reactor vessel internals and a robot manipulator in a virtual dismantling simulator",
      "imageFit": "contain",
      "images": [
        {
          "src": "media/reactor-simulator.webp",
          "alt": "Reactor vessel internals and a robot manipulator in a virtual dismantling simulator",
          "caption": "Virtual reactor-dismantling environment."
        },
        {
          "src": "media/reactor-teleoperation-framework.webp",
          "alt": "Haptic teleoperation, trajectory generation, collision detection, and obstacle avoidance workflow",
          "caption": "Teleoperation and obstacle-interaction framework."
        },
        {
          "src": "media/reactor-obstacle-avoidance.webp",
          "alt": "Sequence of robot end-effector positions around obstacles in reactor vessel internals",
          "caption": "Obstacle interaction and end-effector motion in the simulated environment."
        }
      ]
    },
    {
      "id": "omni-ripe",
      "title": "OmniRIPE and Touch-Ripe",
      "category": "perception",
      "eyebrow": "Non-destructive fruit assessment",
      "status": "OmniRIPE invention disclosure filed",
      "summary": "I am a co-inventor on the filed OmniRIPE invention disclosure for non-destructive fruit firmness and ripeness assessment. I also contributed to demonstrations of the Handheld Touch-Ripe system.",
      "details": [
        "Co-inventor on the filed OmniRIPE invention disclosure for non-destructive fruit firmness and ripeness assessment; contributed to Handheld Touch-Ripe demonstrations."
      ],
      "keyPoints": [
        "Non-destructive fruit assessment",
        "Co-inventor on filed disclosure",
        "Handheld demonstration contributions"
      ],
      "tags": [
        "Fruit firmness",
        "Ripeness assessment",
        "Non-destructive assessment"
      ],
      "video": null,
      "relatedPublicationIds": [],
      "image": "media/omniripe-applications.webp",
      "imageAlt": "Fruit-assessment device illustrations in handheld and pack-line application settings",
      "imageFit": "contain",
      "images": [
        {
          "src": "media/omniripe-applications.webp",
          "alt": "Fruit-assessment device illustrations in handheld and pack-line application settings",
          "caption": "Fruit-assessment device illustrations and application settings."
        },
        {
          "src": "media/touch-ripe-assessment.webp",
          "alt": "Fruit assessment sequence showing collection, physical measurements, tactile palpation, and reference firmness readings",
          "caption": "Fruit sampling and measurement workflow."
        }
      ]
    },
    {
      "id": "wearable-sensing",
      "title": "Wearable multimodal maturity sensing",
      "category": "perception",
      "eyebrow": "Wearable sensor fusion",
      "status": "In preparation",
      "summary": "Collaborative research on wearable multimodal sensing for on-tree, non-destructive maturity assessment using a tactile–FSR fusion approach.",
      "details": [
        "Collaborative work on wearable tactile–FSR sensing for non-destructive maturity assessment of fruit on the tree."
      ],
      "keyPoints": [
        "Wearable multimodal sensing",
        "Tactile–FSR fusion",
        "On-tree maturity assessment"
      ],
      "tags": [
        "Wearable sensing",
        "Tactile sensing",
        "Sensor fusion"
      ],
      "video": null,
      "relatedPublicationIds": [
        "p2"
      ]
    }
  ],
  "fundedProjects": [
    {
      "id": "silal-precision-spraying",
      "projectId": "plant-perception",
      "title": "Precision Spraying for Disease Control in the UAE",
      "funder": "Silal",
      "funding": "AED 600,000 (approximately USD 163,000)",
      "agreement": "Signed contract · 6-month phase",
      "principalInvestigator": "Dr. Irfan Hussain",
      "role": "Team Lead and lead proposal author",
      "contribution": "I wrote the project proposals and led the project team, negotiating the objectives, problem statement and hypotheses directly with Silal.",
      "scope": "A vision-guided precision-spraying device with a camera, embedded AI and a PWM-controlled nozzle for greenhouse pest and disease control, from detection models to laboratory testing."
    }
  ],
  "publications": [
    {
      "id": "j1",
      "title": "AGRI-BT Robot: LLM-Driven Behaviour Trees and VLM Perception for Intelligent Autonomous Greenhouse Operations",
      "authors": "Salman, M., Ud Din, M., and Hussain, I.",
      "venue": "Smart Agricultural Technology, 14, 102298",
      "year": 2026,
      "status": "published",
      "doi": "10.1016/j.atech.2026.102298"
    },
    {
      "id": "j2",
      "title": "Sliding perturbation observer-based adaptive torque control for human-in-the-loop knee exoskeletons",
      "authors": "Elhendawi, N., Aljarah, A., Salman, M., Belal, M., AbuAssi, L., Zweiri, Y., and Hussain, I.",
      "venue": "Control Engineering Practice, 176, 107157",
      "year": 2026,
      "status": "published",
      "doi": "10.1016/j.conengprac.2026.107157"
    },
    {
      "id": "j3",
      "title": "Thermo-mechanical performance evaluation of hybrid NiTi/CF-PEKK composite laminates using experiments and machine learning approaches",
      "authors": "Hussain, M., Salman, M., Zaki, W., and Umer, R.",
      "venue": "Composites Part C: Open Access, 100715",
      "year": 2026,
      "status": "published",
      "doi": "10.1016/j.jcomc.2026.100715"
    },
    {
      "id": "j4",
      "title": "Robust control of a compliant manipulator with reduced dynamics and sliding perturbation observer",
      "authors": "Salman, M., Niu, Z., Singh, R., Kshetrimayum, L., and Hussain, I.",
      "venue": "Scientific Reports, 15, 8934",
      "year": 2025,
      "status": "published",
      "doi": "10.1038/s41598-025-91904-1"
    },
    {
      "id": "j5",
      "title": "Perturbation Observer-Based Obstacle Detection and Its Avoidance Using Artificial Potential Field in the Unstructured Environment",
      "authors": "Salman, M., Khan, H., and Lee, M. C.",
      "venue": "Applied Sciences, 13(2), 943",
      "year": 2023,
      "status": "published",
      "doi": "10.3390/app13020943"
    },
    {
      "id": "j6",
      "title": "Force/Torque-Based Impedance Control With Perturbation Observer-Toward High Payload System Robust Trajectory Tracking",
      "authors": "Khan, H., Lee, M. C., Lee, J. W., Li, C., and Salman, M.",
      "venue": "IEEE Access, 10, pp. 119150–119161",
      "year": 2022,
      "status": "published",
      "doi": "10.1109/ACCESS.2022.3221535"
    },
    {
      "id": "j7",
      "title": "Robust Control Design for Accurate Trajectory Tracking of Multi-Degree-of-Freedom Robot Manipulator in Virtual Simulator",
      "authors": "Abbasi, S. J., Khan, H., Lee, J. W., Salman, M., and Lee, M. C.",
      "venue": "IEEE Access, 10, pp. 17155–17168",
      "year": 2022,
      "status": "published",
      "doi": "10.1109/ACCESS.2022.3149298"
    },
    {
      "id": "c1",
      "title": "CLIP-LLM: A Framework for Autonomous Plant Disease Management in Greenhouse",
      "authors": "Salman, M., Ud Din, M., and Hussain, I.",
      "venue": "ICINCO, Vol. 2, pp. 202–210, SciTePress",
      "year": 2025,
      "status": "published",
      "doi": "10.5220/0013674200003982"
    },
    {
      "id": "c2",
      "title": "Super Twisting Sliding Mode Control-Based Impedance Control for Robot Arm End-Effector Force Tracking",
      "authors": "Khan, H., Abbasi, S. J., Salman, M., and Lee, M. C.",
      "venue": "SICE Annual Conference",
      "year": 2022,
      "status": "published",
      "doi": "10.23919/SICE56594.2022.9905784"
    },
    {
      "id": "c3",
      "title": "Sensor-less Obstacle Collision Detection for Robot Manipulator",
      "authors": "Salman, M., Khan, H., Abbasi, S. J., Kim, J. H., Lee, J. W., and Lee, M. C.",
      "venue": "International Conference on Ubiquitous Robots",
      "year": 2022,
      "status": "published",
      "doi": "10.1109/UR55393.2022.9826255"
    },
    {
      "id": "c4",
      "title": "Dynamics Analysis and Control of 5 DOF Robot Manipulator",
      "authors": "Salman, M., Khan, H., Abbasi, S. J., and Lee, M. C.",
      "venue": "ICCAS, pp. 1705–1709",
      "year": 2021,
      "status": "published",
      "doi": "10.23919/ICCAS52745.2021.9649858"
    },
    {
      "id": "b1",
      "title": "BLIP-LLM Framework for Autonomous Plant Disease Management",
      "authors": "Salman, M., Ud Din, M., and Hussain, I.",
      "venue": "Lecture Notes in Electrical Engineering, Springer",
      "year": null,
      "status": "in press",
      "doi": null
    },
    {
      "id": "s1",
      "title": "AI-Driven Plant Disease Detection and Precision Spraying: A Sense-Decide-Spray Review of the Perception-to-Actuation Pipeline",
      "authors": "Salman, M., Ud Din, M., and Hussain, I.",
      "venue": "Computers and Electronics in Agriculture · minor revision",
      "year": null,
      "status": "under review",
      "doi": null
    },
    {
      "id": "s2",
      "title": "Haptic-Enabled Agricultural Teleoperation for Safe Human-Robot Interaction: A Feasibility and Performance Assessment",
      "authors": "Abubakar, A., Salman, M., and Hussain, I.",
      "venue": "Computers and Electronics in Agriculture · under revision",
      "year": null,
      "status": "submitted",
      "doi": null
    },
    {
      "id": "s3",
      "title": "WITR: Whole-Body Informed Transition Refinement for Mobile Bimanual Manipulation",
      "authors": "Ud Din, M., Salman, M., Mohsan, M. M., and Hussain, I.",
      "venue": "ICRA 2027",
      "year": 2027,
      "status": "submitted",
      "doi": null
    },
    {
      "id": "s4",
      "title": "Hapti-Harvest: Contact-Aware Tomato Harvesting via Haptic Demonstration-Guided Diffusion Policy",
      "authors": "Abu Bakr, A., Salman, M., Mohsan, M. M., and Hussain, I.",
      "venue": "ICRA 2027",
      "year": 2027,
      "status": "submitted",
      "doi": null
    },
    {
      "id": "p1",
      "title": "HumaRipe: A See-Then-Touch Vision-Tactile Cascade for Robotic Tomato Ripeness Assessment on a Humanoid Mobile Manipulator",
      "authors": "Salman, M., Mohsan, M. M., Musthfa, Y., Ahmad, M., and Hussain, I.",
      "venue": "Manuscript in preparation",
      "year": null,
      "status": "in preparation",
      "doi": null
    },
    {
      "id": "p2",
      "title": "Wearable Multimodal Sensing for On-Tree Non-destructive Maturity Assessments: A Tactile-FSR Fusion Approach",
      "authors": "Collaborative manuscript; author list not specified in the CV",
      "venue": "Manuscript in preparation",
      "year": null,
      "status": "in preparation",
      "doi": null
    }
  ],
  "education": [
    {
      "degree": "PhD in Engineering, Mechanical Engineering",
      "institution": "Khalifa University",
      "location": "UAE",
      "period": "2023–2026",
      "details": [
        "Defence successfully completed 20 October 2026",
        "GPA 3.45 / 4.00",
        "Advisor: Dr. Irfan Hussain"
      ],
      "thesis": "Agentic AI for Autonomous Greenhouse Robotics: Grounding Natural Language into Adaptive Behavior Trees"
    },
    {
      "degree": "Master of Science, Mechanical Engineering",
      "institution": "Pusan National University",
      "location": "South Korea",
      "period": "2020–2022",
      "details": [
        "Major: Intelligent Control and Automation",
        "GPA 4.39 / 4.50; ranked 1st of 4 in class",
        "Degree awarded February 2023"
      ],
      "thesis": null
    },
    {
      "degree": "Bachelor of Mechatronics Engineering",
      "institution": "Air University",
      "location": "Islamabad, Pakistan",
      "period": "2015–2019",
      "details": [
        "CGPA 3.55 / 4.00",
        "Academic standing: Honors"
      ],
      "thesis": null
    }
  ],
  "experience": [
    {
      "role": "Doctoral Researcher",
      "institution": "Khalifa University",
      "location": "Abu Dhabi, UAE",
      "period": "2023–2026",
      "details": [
        "Agri-Robotics Laboratory; advisor: Dr. Irfan Hussain",
        "Language-guided robotics, vision–tactile sensing, haptic teleoperation and mobile manipulation",
        "TIAGo Pro field deployment, sensing integration, robot diagnostics and experimental evaluation"
      ]
    },
    {
      "role": "Graduate Researcher and Research Assistant",
      "institution": "Pusan National University",
      "location": "South Korea",
      "period": "2020–2023",
      "details": [
        "Measurement and Control Laboratory",
        "Eight-DOF reactor-dismantling simulation, manipulator control and haptic teleoperation"
      ]
    },
    {
      "role": "Lab Engineer",
      "institution": "National University of Sciences and Technology (NUST)",
      "location": "Islamabad, Pakistan",
      "period": "2019–2020",
      "details": [
        "Electronics and mechatronics laboratory teaching, equipment operation, technical reporting and coursework support"
      ]
    }
  ],
  "skills": [
    {
      "label": "Foundation models",
      "items": [
        "LoRA/rsLoRA",
        "PEFT",
        "Transformers",
        "CodeLlama-7B",
        "CLIP",
        "BLIP-2",
        "GGUF quantisation",
        "llama.cpp",
        "ONNX"
      ]
    },
    {
      "label": "Robot learning",
      "items": [
        "Haptic teleoperation",
        "Demonstration collection for diffusion-policy learning",
        "Real-robot experiments and evaluation"
      ]
    },
    {
      "label": "Robot software",
      "items": [
        "ROS 2",
        "BehaviorTree.CPP",
        "SLAM mapping",
        "Nav2",
        "AMCL",
        "MoveIt workflows",
        "Gazebo",
        "TF",
        "ROS bags",
        "ROS 2 diagnostics"
      ]
    },
    {
      "label": "Platforms and sensing",
      "items": [
        "TIAGo Pro",
        "Neuromeka Indy7",
        "Franka/Lambda teleoperation platform",
        "RealSense D405/D435",
        "GelSight Mini"
      ]
    },
    {
      "label": "Control and simulation",
      "items": [
        "Sliding perturbation observers",
        "Impedance control",
        "Reduced-dynamics control",
        "MATLAB",
        "Simulink",
        "Simscape Multibody",
        "SolidWorks familiarity"
      ]
    },
    {
      "label": "Programming",
      "items": [
        "Python",
        "C/C++",
        "PyTorch",
        "GPU training",
        "Checkpoint evaluation"
      ]
    },
    {
      "label": "Languages",
      "items": [
        "English",
        "Urdu",
        "Punjabi"
      ]
    }
  ],
  "teaching": [
    {
      "title": "Teaching Assistant, Khalifa University",
      "detail": "Three years supporting Introduction to Robotics and Computer Control Systems, and training undergraduate interns."
    },
    {
      "title": "Laboratory and research support",
      "detail": "Organised laboratory equipment, maintained inventory records and contributed to research proposal development; collaborated across AI, perception, controls and robot integration."
    }
  ],
  "innovation": [
    {
      "title": "OmniRIPE and Touch-Ripe",
      "detail": "Co-inventor on the filed OmniRIPE invention disclosure for non-destructive fruit firmness and ripeness assessment; contributed to Handheld Touch-Ripe demonstrations."
    },
    {
      "title": "Cambridge EnterpriseTECH",
      "detail": "Completed with Distinction, Cambridge Judge Business School, Cohort 18, January–April 2026; technology commercialisation and team feasibility work."
    },
    {
      "title": "Research communication",
      "detail": "ICINCO 2025 in Marbella, Spain; Al Ain Future Business Forum 2026; agricultural robotics demonstrations."
    }
  ]
};
