
import './Navbar.css'
import React, { useState } from "react";
import '../../pages/pagestyle/SituationalQuest.css'

function SituationalQuest() {
  // QUESTIONS DATA (Decision Tree)
  
  const questions = {
    firstquestion: {
      text: "Ano ba ang hilig mo sa ngayon?",
      options: [
        { label: "Hilig ang maglaro ng mga games?", value: "a", next: "ComputerTechPath" },
        { label: "Magbuild ng bahay or mag design", value: "b", next: "EngineeringPath" },
        { label: "Manghuli ng masasamang tao", value: "c", next: "CriminologyPath" },
        { label: "Turuan ang mga bata sa tamang asal", value: "d", next: "EducationPath" },
        { label: "Tumulong sa mga taong sugatan", value: "e", next: "NursingPath" },
        { label: "Mahilig magbenta ng kung ano ano", value: "f", next: "MarketingPath" },
        { label: "Mag handle ng mga tao", value: "g", next: "TourismPath" },
        { label: "Magdesign ng mga bahay ", value: "h", next: "ArchitecturePath" },
        { label: "Tumulong sa mga taong may Depression to comfort them", value: "i", next: "PsychologyPath" },
        { label: "Tsismosa kaba? At hilig mo magkalat ng impormasyon na tama?", value: "j", next: "JournalismPath" },

      ]
    },


          // COURSE PATH 

    ComputerTechPath: {  // BSCS/BSIT Programming Path
      text: "May system error na lumabas sa iyong Screen Monitor, ano ang gagawin mo?",
      options: [
        { label: " Basahin ang error at i-search o magtanong kay GPT kung ano ang cause at pano mag-fix // TAMA", value: "a", next: "qComputer2", course: "Computer", score: 10 }, //TAMA
        { label: " Check structural integrity // Engineering", value: "b", next: "EngineeringPath", course: "Engineering", score: 2 },
        { label: " Observe and secure the situation // Criminology", value: "c", next: "CriminologyPath", course: "Criminology", score: 2 },
        { label: " Explain in a simpler and kinder way // Education", value: "d", next: "EducationPath", course: "Education", score: 2 }
      ]
    },
                       qComputer2: {
                       text: "Biglang nag-crash ang website. Ano ang una mong icha-check?",
                       options: [
                     { label: " Check backend/server logs // TAMA", value: "a", next: "qComputer3" }, //TAMA
                     { label: " Inspect basic mechanical or electrical parts // Engineering", value: "b", next: "EngineeringPath" },
                     { label: " Follow strict time and dosage // Nursing", value: "c", next: "NursingPath" },
                     { label: " Explain in a simpler and kinder way.", value: "d", next: "EducationPath" },
                      ]
                      },

                      qComputer3: {
                       text: "Sa isang complex na problema, paano mo sisimulan?",
                       options: [
                     { label: " Hatiin ito sa maliliit na parts // TAMA", value: "a", next: "qComputer4" }, //TAMA
                     { label: " Measurements and structural layout // Engineering", value: "b", next: "EngineeringPath" },
                     { label: " Observe discreetly and report if needed // Criminology", value: "c", next: "CriminologyPath" },
                     { label: " Guide them and assign roles // Education", value: "d", next: "EducationPath" },
                      ]
                      },

                      qComputer4: {
                       text: "Kapag may bug sa code, anong gagawin mo?",
                       options: [
                     { label: " Check measurements // Architect", value: "a", next: "ArchitecturePath" },
                     { label: " Calm both and mediate //  Psycho.", value: "b", next: "PsychologyPath" },
                     { label: " Debug using tools or console log para makita ang root cause // TAMA", value: "c", next: "qComputer5" }, //TAMA
                     { label: " Measurements and structural layout // Engineering", value: "d", next: "EngineeringPath" }
                      ]
                      },

                      qComputer5: {
                       text: "May computer na ayaw mag-on. Ano ang unang gagawin mo?",
                       options: [
                     { label: " Check the cables power connection first // TAMA", value: "a", next: "end" }, //TAMA
                     { label: " Check measurements // Architect", value: "b", next: "ArchitecturePath" },
                     { label: " Calm both and mediate //  Psycho.", value: "c", next: "PsychologyPath" },
                     { label: " Measurements and structural layout // Engineering ", value: "d", next: "EngineeringPath" }
                      ]
                      },

                      recommendedCourse: { //BSIT / Computer Science (Programming / Tech Track)
                       text: "ANG SUITED COURSE FOR YOU IS NIGGER COURSE WHICH IS BSCS",
                       
                      },




    EngineeringPath: {  // Civil / Mechanical / Electrical
      text: "Kung may kailangan buuin, paano ka nagsisimula?",
      options: [
        { label: " Check backend/server logs // Computer", value: "a", next: "ComputerTechPath" },
        { label: " Follow a plan and compute needed materials // TAMA", value: "b", next: "qEngineering2" }, // TAMA
        { label: " Check measurements // Architect", value: "c", next: "ArchitecturePath" },
        { label: " Calm both and mediate //  Psycho.", value: "d", next: "PsychologyPath" },
      ]
    },
                      qEngineering2: {
                       text: "Kapag gagawa ka ng project, ano ang una mong ginagawa?",
                       options: [
                     { label: " May taong may sakit at umiiyak. Ano gagawin mo? // Nursing", value: "a", next: "NursingPath" },
                     { label: " Find the most engaging story. // Journalism", value: "b", next: "JournalismPath" },
                     { label: " Calm both and mediate //  Psycho.", value: "c", next: "PsychologyPath" },
                     { label: " Planning and feasibility // TAMA", value: "d", next: "qEngineering3" }, // TAMA 
                      ]
                      },

                      qEngineering3: {
                       text: "May blueprint ka. Ano ang unang tingnan?",
                       options: [
                     { label: " Measurements and structural layout // TAMA", value: "a", next: "qEngineering4" }, //TAMA
                     { label: " Find the most engaging story. // Journalism", value: "b", next: "JournalismPath" },
                     { label: " Calm both and mediate //  Psycho.", value: "c", next: "PsychologyPath" },
                     { label: " Check backend // Computer", value: "d", next: "ComputerTechPath" }
                      ]
                      },

                      qEngineering4: {
                       text: "May machine na di gumagana. Ano ang first step?",
                       options: [
                     { label: " Run Troubleshoot // Computer", value: "a", next: "ComputerTechPath" },
                     { label: " Calm both and mediate //  Psycho", value: "b", next: "PsychologyPath" },
                     { label: " Inspect basic mechanical or electrical parts // TAMA", value: "c", next: "qEngineering5" }, //TAMA 
                     { label: " Collect evidence // Criminology", value: "d", next: "CriminologyPath" }
                      ]
                      },

                      qEngineering5: {
                       text: "May maliit na tulay na nasira. Ano ang unang ia-assess mo",
                       options: [
                     { label: " Check structural integrity // TAMA ", value: "a", next: "end" }, //TAMA
                     { label: " Risks, ROI, and legitimacy// Marketing ", value: "b", next: "MarketingPath" },
                     { label: " Collect evidence // Criminology", value: "c", next: "CriminologyPath" },
                     { label: " Measurements and structural layout // Engineering", value: "d", next: "EngineeringPath" }
                      ]
                      },




      CriminologyPath: {  //  Police or Soldier
      text: "May nakaaway ang kaklase mo. Ano gagawin mo?",
      options: [
        { label: " Calm both sides and prevent escalation // TAMA", value: "a", next: "qCriminology2" }, // TAMA / 
        { label: " Help in multitasking // Tourism", value: "b", next: "TourismPath" },
        { label: " Follow a plan and compute needed materials // Engineer", value: "c", next: "EngineeringPath" }, 
        { label: " Redesign with better spacing.// Architecture ", value: "d", next: "ArchitecturePath" },
      ]
    },
                      qCriminology2: {
                       text: "May nawawalang gamit. Ano ang una mong iimbestigahan?",
                       options: [
                     { label: " Check backend/server logs // Computer", value: "a", next: "ComputerTechPath" },
                     { label: " Prepare questions beforehand // Journalism ", value: "b", next: "JournalismPath" },
                     { label: " Debug using tools or console log para makita ang root cause // Computer ", value: "c", next: "ComputerTechPath" },
                     { label: " Ask for witnesses and gather information // TAMA", value: "d", next: "qCriminology3" } // TAMA
                      ]
                      },

                      qCriminology3: {
                       text: "May naganap na gulo. Ano ang una mong gagawin?",
                       options: [
                     { label: " Susuwayin ang mga bata // Education ", value: "a", next: "EducationPath" },
                     { label: " Observe and secure the situation // TAMA", value: "b", next: "qCriminology4" }, //TAMA
                     { label: " Mag upgrade ng Memory //Computer", value: "c", next: "ComputerTechPath" },
                     { label: " I-comfort ang customer //Psychology ", value: "d", next: "PsychologyPath" },
                      ]
                      },

                      qCriminology4: {
                       text: "May suspicious activity sa mga street. Ano ang gagawin mo?",
                       options: [
                     { label: " Observe discreetly and report if needed // TAMA ", value: "a", next: "qCriminology5" }, //TAMA 
                     { label: " Magpatulong sa IT Experts // Computer", value: "b", next: "ComputerTechPath" },
                     { label: " Guide them and assign roles // Education", value: "c", next: "EducationPath" },
                     { label: " Alukin ng Online Shopping// Marketing ", value: "d", next: "MarketingPath" },
                      ]
                      },

                      qCriminology5: {
                       text: "Sa isang case, ano ang uunahin?",
                       options: [
                     { label: " Collect evidence // TAMA", value: "a", next: "end" }, //TAMA
                     { label: " Measurements and structural layout // Engineering", value: "b", next: "EngineeringPath" },
                     { label: " Susuwayin ang mga bata // Education ", value: "c", next: "EducationPath" },
                     { label: " Mag upgrade ng Memory // Computer", value: "d", next: "ComputerTechPath" },
                      ]
                      },




    EducationPath: {  //  Teacher  
      text: "May batang nahihirapan sa lesson. Ano ang gagawin mo?",
      options: [
        { label: " Calm both sides and prevent escalation // Criminology", value: "a", next: "CriminologyPath" },
        { label: " Follow strict time and dosage // Nursing ", value: "b", next: "NursingPath" },
        { label: " Budget planning // Marketing ", value: "c", next: "MarketingPath" },
        { label: " Explain in a simpler and kinder way. // TAMA", value: "d", next: "qTeacher2" }, // TAMA
      ]
    },
                      qTeacher2: {
                       text: "Kung may nagkamali sa lesson, paano itutuwid?",
                       options: [
                     { label: " Measurements and structural layout // Engineering", value: "a", next: "EngineeringPath" },
                     { label: " Correct gently and explain properly // TAMA", value: "b", next: "qTeacher3" }, // TAMA
                     { label: " Redo proper scaling // Architect", value: "c", next: "ArchitecturePath" },
                     { label: " Magsumbong sa Police // Criminology ", value: "d", next: "CriminologyPath" },
                      ]
                      },

                      qTeacher3: {
                       text: "Kung may hindi ka alam na tanong, anong gagawin mo?",
                       options: [
                     { label: " Check backend/server logs // Computer", value: "a", next: "ComputerTechPath" },
                     { label: " Research and learn before answering // TAMA", value: "b", next: "qTeacher4" }, //TAMA
                     { label: " Magsumbong sa awtoridad // Criminology ", value: "c", next: "CriminologyPath" },
                     { label: " Clean wound or give first aid // Nurse", value: "d", next: "NursingPath" },
                      ]
                      },

                      qTeacher4: {
                       text: "Sa group work, paano mo ine-encourage ang teamwork?",
                       options: [
                     { label: " Calm both and mediate //  Psycho.", value: "a", next: "PsychologyPath" },
                     { label: " Guide them and assign roles // TAMA", value: "b", next: "qTeacher5" }, //TAMA 
                     { label: " Debug using tools or console log para makita ang root cause // Computer", value: "c",next: "ComputerTechPath" },
                     { label: " Redo proper scaling // Architect", value: "d", next: "ArchitecturePath" },
                      ]
                      },

                      qTeacher5: {
                       text: "Kung may magulo sa klase, paano mo ima-manage?",
                       options: [
                     { label: " Calmly talk to the student and maintain order // TAMA", value: "a", next: "end" }, //TAMA
                     { label: " Check backend/server logs // Computer", value: "b", next: "ComputerTechPath" },
                     { label: " I-comfort ang customer //Psychology ", value: "c", next: "PsychologyPath" },
                     { label: " Identify customer needs // Marketing", value: "d", next: "MarketingPath" }
                      ]
                      },




    NursingPath: {  //  Nurse
      text: "May medication schedule. Paano mo ia-organize?",
      options: [
        { label: " Ipakita ang Warranty of Arrest // Criminology", value: "a", next: "CriminologyPath" },
        { label: " Follow strict time and dosage // TAMA", value: "b", next: "qNursing2" }, // TAMA
        { label: " Organize and plan properly // Tourism ", value: "c", next: "TourismPath" },
        { label: " Budget planning // Marketing ", value: "d", next: "MarketingPath" },
      ]
    },
                      qNursing2: {
                       text: "Kung may emergency, paano ka magre-react?",
                       options: [
                     { label: " Measurements and structural layout // Engineering", value: "a", next: "EngineeringPath" },
                     { label: " I-comfort ang customer// Psychology ", value: "b", next: "PsychologyPath" },
                     { label: " Stay calm and act fast // TAMA", value: "c", next: "qNursing3" }, // TAMA
                     { label: " Calm both and mediate // Psychology.", value: "c", next: "PsychologyPath" },
                      ]
                      },

                      qNursing3: {
                       text: "May taong may sakit at umiiyak. Ano gagawin mo?",
                       options: [
                     { label: "Comfort them and assist // TAMA", value: "a", next: "qNursing4" }, //TAMA
                     { label: "Recalculate and check discrepancies // Marketing", value: "b", next: "MarketingPath" },
                     { label: "Find the most engaging story. // Journalism", value: "c", next: "JournalismPath" },
                     { label: "Follow the blueprint and compute needed materials for building // Engineering", value: "d", next: "EngineeringPath" },
                      ]
                      },

                      qNursing4: {
                       text: "May nahihilo. Ano gagawin mo?",
                       options: [
                     { label: "Help them sit down and check condition // TAMA", value: "a", next: "qNursing5" }, //TAMA 
                     { label: "Add more PC fan for better air flow // Computer", value: "b", next: "ComputerTechPath" },
                     { label: "Recalculate and check discrepancies // Marketing", value: "c", next: "MarketingPath" },
                     { label: " Collect personal information // Criminology", value: "c", next: "CriminologyPath" },
                      ]
                      },

                      qNursing5: {
                       text: "May nasugatan. Ano ang una mong gagawin?",
                       options: [
                     { label: "Clean wound / give first aid // TAMA", value: "a", next: "end" }, //TAMA
                     { label: " Collect evidence // Criminology", value: "b", next: "CriminologyPath" },
                     { label: "Measurements and structural layout // Engineering", value: "c", next: "EngineeringPath" },
                     { label: "Check measurements / Architect", value: "d", next: "ArchitecturePath" },
                      ]
                      },




    MarketingPath: {  //  Acountancy/Business/MarketingPath
      text: "Sa selling activity, paano ka nag-aapproach?",
      options: [
        { label: " Magsumbong sa Pulis // Criminology", value: "a", next: "CriminologyPath" },
        { label: " Organize and plan properly // Tourism", value: "b", next: "TourismPath" },
        { label: " Identify customer needs // TAMA", value: "c", next: "qMarketingPath2" }, // TAMA
        { label: " Check measurements // Architecture", value: "d", next: "ArchitecturePath" },
      ]
    },
                      qMarketingPath2: {
                       text: "May investment offer. Ano ang tinitingnan mo?",
                       options: [
                     { label: " Magsumbong sa Pulis // Crim", value: "a", next: "CriminologyPath" },
                     { label: " Risks, ROI, and legitimacy // TAMA", value: "b", next: "qMarketingPath3" }, // TAMA
                     { label: " Guide them and assign roles // Education", value: "c", next: "EducationPath" },
                     { label: " Planning and feasibility // Engineering", value: "d", next: "EngineeringPath" }
                      ]
                      },

                      qMarketingPath3: {
                       text: "May financial problem ang group. Ano gagawin mo?",
                       options: [
                     { label: " Budget planning // TAMA", value: "a", next: "qMarketingPath4" }, //TAMA
                     { label: " E-upgrade ang GPU // Computer", value: "b", next: "ComputerTechPath" },
                     { label: " Comfort them and assist // Nursing", value: "c", next: "NursingPath" },
                     { label: " Calm both and mediate //  Psycho", value: "d", next: "PsychologyPath" },
                      ]
                      },

                      qMarketingPath4: {
                       text: "May pera na hindi balanced. Ano ang gagawin mo?",
                       options: [
                     { label: " Recalculate and check discrepancies // TAMA", value: "a", next: "qMarketingPath5" }, //TAMA 
                     { label: " E-upgrade ang PC // Computer", value: "b", next: "ComputerTechPath" },
                     { label: " Comfort them and assist // Nursing", value: "c", next: "NursingPath" },
                     { label: " Planning and feasibility // Engineering", value: "d", next: "EngineeringPath" },
                      ]
                      },

                      qMarketingPath5: {
                       text: "Kung may budget task, paano mo gagawin?",
                       options: [
                     { label: " Planning and feasibility // Engineering", value: "a", next: "EngineeringPath" },
                     { label: " Allocate properly and compute expenses // TAMA", value: "b", next: "end" }, //TAMA
                     { label: " Measurements and structural layout // Engineering", value: "c", next: "EngineeringPath" },
                     { label: " Collect evidence // Criminology", value: "d", next: "CriminologyPath" }
                      ]
                      },                  





    TourismPath: {  // Hospitality/TourismPath
      text: "May hindi satisfied na customer. Ano gagawin mo?",
      options: [
        { label: " Maling Path to i-edit pa mamaya // Crim", value: "a", next: "qCriminologyPath" },
        { label: " Check backend/server logs // Computer", value:"b", next: "ComputerTechPath"},
        { label: " Apologize and offer assistance // Tourism", value: "c", next: "qTourismPath2" }, // TAMA
        { label: " Planning and feasibility // Engineering", value: "d", next: "EngineeringPath" },
      ]
    },
                      qTourismPath2: {
                       text: "Kakulangan staff sa event. Ano gagawin mo?",
                       options: [
                     { label: " Basahin ang error at i-search o magtanong kay GPT kung ano ang cause at pano mag-fix // Computer", value: "a", next: "ComputerTechPath" },
                     { label: " Help in multitasking // TAMA", value: "b", next: "qTourismPath3" }, // TAMA
                     { label: " Inspect basic mechanical or electrical parts // Engineering", value: "c", next: "EngineeringPath" },
                     { label: " Collect evidence // Criminology", value: "d", next: "CriminologyPath" }
                      ]
                      },

                      qTourismPath3: {
                       text: "May naliligaw na guest. Ano gagawin mo?",
                       options: [
                     { label: " Guide them politely // TAMA", value: "a", next: "qTourismPath4" }, //TAMA
                     { label: " Calm both and mediate //  Psycho", value: "b", next: "PsychologyPath" },
                     { label: " Debug using tools or console log para makita ang root cause // Computer", value: "c", next: "ComputerTechPath" },
                     { label: " Clean wound or give first aid // Nurse", value: "d", next: "NursingPath" },
                      ]
                      },

                      qTourismPath4: {
                       text: "May schedule na kailangan ayusin. Ano approach?",
                       options: [
                     { label: " Clean wound or give first aid // Nurse", value: "a", next: "NursingPath" },
                     { label: " Maling Path to i-edit pa mamaya", value: "b", next: "ComputerTechPath" },
                     { label: " Organize and plan properly // TAMA", value: "c", next: "qTourismPath5" }, //TAMA 
                     { label: " Planning and feasibility // Engineering", value: "d", next: "EngineeringPath" },
                      ]
                      },

                      qTourismPath5: {
                       text: "May stressed client. Ano gagawin mo?",
                       options: [
                     { label: " Planning and Calculate // Engineering", value: "a", next: "EngineeringPath" },
                     { label: "Speak politely and calmly // TAMA", value: "a", next: "end" }, //TAMA
                     { label: " Inspect basic mechanical or electrical parts // Engineering", value: "c", next: "EngineeringPath" },
                     { label: " Collect evidence // Criminology", value: "d", next: "CriminologyPath" },
                      ]
                      },        




    ArchitecturePath: {  // Architecture 
      text: "May papagawa na bahay. Ano ang first step?",
      options: [
        { label: " Magsumbong sa Pulis // Crim", value: "a", next: "CriminologyPath" },
        { label: " Create a design concept //TAMA", value: "b", next: "qArchitecturePath2" }, // TAMA
        { label: " Organize and plan properly // Tourism", value: "c", next: "TourismPath" },
        { label: " Planning and feasibility // Engineering", value: "d", next: "EngineeringPath" },
      ]
    },
                      qArchitecturePath2: {
                       text: "Pangit ang layout. Ano gagawin mo?",
                       options: [
                     { label: " Magsukat at i-calculate // Engineering", value: "a", next: "EngineeringhPath" },
                     { label: " Magpatulong sa IT Experts // Computer", value: "b", next: "ComputerTechPath" },
                     { label: " Redesign with better spacing // TAMA", value: "c", next: "qArchitecturePath3" }, // TAMA
                     { label: " Mag upgrade ng Memory // Computer", value: "d", next: "ComputerTechPath" },
                      ]
                      },

                      qArchitecturePath3: {
                       text: "May kulang sa structure plan. Ano ia-adjust mo?",
                       options: [
                     { label: " Find the most engaging story // Journalism", value: "a", next: "JournalismPath" },
                     { label: " Check measurements // TAMA", value: "b", next: "qArchitecturePath4" }, //TAMA
                     { label: " Relaxation or coping techniques // Psycho", value: "c", next: "PsychologyPath" }, 
                     { label: " Identify customer needs // Marketing", value: "d", next: "MarketingPath" }
                      ]
                      },

                      qArchitecturePath4: {
                       text: "Kung may mali sa sukat, ano gagawin mo?",
                       options: [
                     { label: " Find the most engaging story // Journalism", value: "a", next: "JournalismPath" },
                     { label: " Redo proper scaling // TAMA", value: "b", next: "qArchitecturePath5" }, //TAMA 
                     { label: " Check the cables power connection first // Computer", value: "c", next: "ComputerTechPath" },
                     { label: " Planning and feasibility // Engineering", value: "d", next: "EngineeringPath" }
                      ]
                      },

                      qArchitecturePath5: {
                       text: "May drawing task ka. Ano uunahin?",
                       options: [
                     { label: " Sketch basic form // TAMA", value: "a", next: "end" }, //TAMA
                     { label: " Measurements and structural layout // Engineering", value: "b", next: "EngineeringPath" },
                     { label: " Magpatulong sa IT Experts // Computer", value: "c", next: "ComputerTechPath" },
                     { label: " Identify customer needs // Marketing", value: "d", next: "MarketingPath" },
                      ]
                      },   
    



    PsychologyPath: {  // Architecture 
      text: "May behavioral issue. Ano gagawin mo?",
      options: [
        { label: " Magsumbong sa mga Pulis // Criminology", value: "a", next: "CriminologyPath" },
        { label: " Observe pattern before judging // TAMA", value: "b", next: "qPsychologyPath2" }, // TAMA
        { label: " Relaxation or coping techniques // Psycho", value: "c", next: "PsychologyPath" },
        { label: " Clean wound or give first aid // Nurse", value: "d", next: "NursingPath" },
      ]
    },
                      qPsychologyPath2: {
                       text: "May need maglabas ng feelings. Ano gagawin mo?",
                       options: [
                     { label: " Mag fix ng code para mawala ang problema // Computer", value: "a", next: "ComputerTechPath" },
                     { label: " Listen without judgment // TAMA", value: "b", next: "qPsychologyPath3" }, // TAMA
                     { label: " Inspect basic mechanical or electrical parts // Engineering", value: "c", next: "EngineeringPath" },
                     { label: " Collect evidence // Criminology", value: "d", next: "CriminologyPath" },
                      ]
                      },

                      qPsychologyPath3: {
                       text: "May nag-aaway. Ano gagawin mo?",
                       options: [
                     { label: " Measurements and structural layout // Engineering", value: "a", next: "EngineeringPath" }, 
                     { label: " Alalayan ang sugatan // Nursing", value: "b", next: "NursingPath" },
                     { label: " Calm both and mediate // TAMA", value: "c", next: "qPsychologyPath4",  }, //TAMA
                     { label: " Ipakulong ang gumagawa ng masama // Crim ", value: "d", next: "CriminologyPath", course: "Criminology", score: 2 }, 
                      ]
                      },

                      qPsychologyPath4: {
                       text: "May nai-stress. Ano ang advice mo?",
                       options: [
                     { label: " Relaxation or coping techniques // TAMA", value: "a", next: "qPsychologyPath5", course: "Psychology", score: 10 }, //TAMA 
                     { label: " Maglaro ng Online games sa PC // Computer", value: "b", next: "ComputerTechPath", course: "Computer", score: 2 },
                     { label: " Mag-ipon para magkapagpatayo ng business // Marketing", value: "c", next: "MarketingPath", course: "Marketing", score: 2 },
                     { label: " Collect evidence // Criminology", value: "d", next: "CriminologyPath", course: "Criminology", score: 2 },
                      ]
                      },

                      qPsychologyPath5: {
                       text: "May malungkot kang kaklase. Ano gagawin mo?",
                       options: [
                     { label: " Talk to them and listen // TAMA", value: "a", next: "end", course: "Psychology", score: 10 }, //TAMA
                     { label: " Measurements and structural layout // Engineering", value: "b", next: "EngineeringPath", course: "Engineering", score: 2 },
                     { label: " Make her calm and comfort // TAMA", value: "c", next: "end", course: "Psychology", score: 10  }, //TAMA
                     { label: " Collect evidence // Criminology", value: "d", next: "CriminologyPath", coures: "Criminology", score: 2 },
                      ]
                      },




    JournalismPath: {  // Communication/Media/JournalismPath
      text: "May balita ka. Ano first step?",
      options: [
        { label: "Relaxation or coping techniques // Psycho", value: "a", next: "PsychologyPath", course: "Psychology", score: 2 },
        { label: " Verify the information //TAMA", value: "b", next: "qJournalismPath2", course: "Journalism", score: 10 }, // TAMA
        { label: " Mag-ipon para magkapagpatayo ng business // Marketing", value: "c", next: "MarketingPath", course: "Marketing", score: 2 },
        { label: " Ipakulong ang gumagawa ng masama // Crim ", value: "d", next: "CriminologyPath", course: "Criminology", score: 2}, 
      ]
    },
                      qJournalismPath2: {
                       text: "May fake news. Ano gagawin mo?",
                       options: [
                     { label: " Measurements and structural layout // Engineering", value: "a", next: "EngineeringPath", course: "Engineering", score: 2 },
                     { label: " Follow strict time and dosage // Nursing ", value: "b", next: "NursingPath", course: "Nursing", score: 2 },
                     { label: " Fact-check before sharing // TAMA", value: "c", next: "qJournalismPath3", course: "Journalism", score: 10 }, // TAMA
                     { label: " Explain in a simpler and kinder way // Education.", value: "d", next: "EducationPath", course: "Education", score: 2 },
                      ]
                      },

                      qJournalismPath3: {
                       text: "May event. Anong angle kukunin mo?",
                       options: [
                     { label: " Find the most engaging story // TAMA", value: "a", next: "qJournalismPath4", course: "Journalism", score: 10 }, //TAMA
                     { label: " Follow strict time and dosage // Nursing ", value: "b", next: "NursingPath", course: "Nursing", score: 2 },
                     { label: " Mag-ipon para magkapagpatayo ng business // Marketing", value: "c", next: "MarketingPath", course: "Marketing", score: 2 },
                     { label: " Explain in a simpler and kinder way // Education.", value: "d", next: "EducationPath", course: "Education", score: 2 },
                      ]
                      },

                      qJournalismPath4: {
                       text: "May interview. Paano maghahanda?",
                       options: [
                     { label: " Prepare questions beforehand // TAMA", value: "a", next: "qJournalismPath5", course: "Journalism", score: 10 }, //TAMA 
                     { label: " Maglaro ng online games sa PC // Computer", value: "b", next: "ComputerTechPath", course: "Computer", score: 2 },
                     { label: " Inspect basic mechanical or electrical parts // Engineering", value: "c", next: "EngineeringPath", course: "Engineering", score: 2 },
                     { label: " Check measurements // Architecture", value: "d", next: "ArchitecturePath", course: "Architecture", score: 2 },
                      ]
                      },

                      qJournalismPath5: {
                       text: "May story ka. Paano gagawing engaging?",
                       options: [
                     { label: " Organize details and storytelling // TAMA", value: "a", next: "end", course: "Journalism", score: 10 }, //TAMA
                     { label: " Measurements and structural layout // Engineering", value: "b", next: "EngineeringPath", course: "Engineering", score: 2 },
                     { label: " Comfort them and assist // Nursing", value: "c", next: "NursingPath", course: "Nursing", score: 2 },
                     { label: " I-comfort ang customer //Psychology ", value: "d", next: "PsychologyPath", course: "Psychology", score: 2 },
                      ]
                      },                  

    end: {
    text: "End of questions! Thanks for answering.",
    options: []
}
};

const [current, setCurrent] = useState("firstquestion");
const [scores, setScores] = useState({});
const [selectedAnswers, setSelectedAnswers] = useState([]);

const handleAnswer = (opt) => {
if (opt.course) {
setScores(prev => ({
...prev,
[opt.course]: (prev[opt.course] || 0) + opt.score
}));
}
setSelectedAnswers(prev => [...prev, opt.label]);
setCurrent(opt.next);
};

const question = questions[current];

return (
<>
{current === "end" ? (
<div className= "Resultbox">
<h1>Course Recommended For You:</h1>
<h2>{Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b)} </h2>

      <h4>Points per Course:</h4>
      <ul>
        {Object.entries(scores).map(([course, points]) => (
          <li key={course}>{course}: {points} points</li>
        ))}
      </ul>

      <h4>Your Answers:</h4>
      <ul>
        {selectedAnswers.map((ans, index) => (
          <li key={index}>{ans}</li>
        ))}
      </ul>
    </div>
  ) : (
    <div className="QuestionBox">
      <h2>Question :</h2>
      <p>{question.text}</p>
      <div className="options">
        {question.options.map((opt) => (
          <label key={opt.value}>
            <input type="radio" name="answer" onClick={() => handleAnswer(opt)} />
            {opt.label}<br />
          </label>
        ))}
      </div>
    </div>
  )}
</>

);
}

export default SituationalQuest;