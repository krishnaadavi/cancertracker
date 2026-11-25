// Centers & Specialists directory. Centers are the major programs already
// named in the Atlas "Where this is treated" node. Specialists are ONLY
// people verified on an official hospital/university profile page — the
// source URL is stored with each one and shown on the page. This is a
// starting point, not a ranking.

export interface Specialist {
  name: string;
  title: string;
  focus: string;
  profileUrl: string; // official profile page — the verification source
  sourceLabel: string;
}

export interface Center {
  id: string;
  region: string;
  name: string;
  program: string;
  location: string;
  focus: string[];
  url: string;
  specialists: Specialist[];
}

export const centers: Center[] = [
  {
    id: "ut-southwestern",
    region: "South — Texas",
    name: "UT Southwestern Medical Center",
    program: "Brain Tumor Program — Harold C. Simmons Comprehensive Cancer Center / Peter O'Donnell Jr. Brain Institute",
    location: "Dallas, TX",
    focus: ["Brain tumor surgery", "LITT (laser therapy)", "Neuro-oncology", "Clinical trials"],
    url: "https://utswmed.org/doctors/331/neuro-oncology/",
    specialists: [
      {
        name: "Toral R. Patel, M.D.",
        title: "Associate Professor of Neurological Surgery; Director, UT Southwestern Brain Tumor Program",
        focus:
          "Brain tumor surgery for malignant and benign tumors, brain mapping for tumors in eloquent (speech/movement) areas, and LITT for brain metastases, deep gliomas, and radiation necrosis.",
        profileUrl: "https://utswmed.org/doctors/toral-patel/",
        sourceLabel: "UT Southwestern official doctor profile",
      },
    ],
  },
  {
    id: "md-anderson",
    region: "South — Texas",
    name: "UT MD Anderson Cancer Center",
    program: "Brain Tumor Center / Department of Neurosurgery",
    location: "Houston, TX",
    focus: ["Primary and metastatic brain tumors", "Awake surgery & brain mapping", "LITT", "Gamma Knife radiosurgery", "Skull base tumors"],
    url: "https://www.mdanderson.org/research/departments-labs-institutes/departments-divisions/neurosurgery.html",
    specialists: [
      {
        name: "Sujit Prabhu, M.D., FRCS (Ed)",
        title: "Professor of Neurosurgery",
        focus:
          "Surgery for primary and metastatic brain tumors, tumors in eloquent brain regions, brain mapping, laser interstitial thermal therapy (LITT), and Gamma Knife radiosurgery.",
        profileUrl:
          "https://www.mdanderson.org/research/departments-labs-institutes/departments-divisions/neurosurgery/faculty-staff.html",
        sourceLabel: "MD Anderson Neurosurgery faculty page (official)",
      },
      {
        name: "Frederick Lang, M.D., FACS",
        title: "Professor and Chair of Neurosurgery; Director, Brain Tumor Center Executive Committee",
        focus:
          "Surgery for primary and metastatic brain tumors, insular tumors, tumors in eloquent brain regions, and viral therapies for brain tumors.",
        profileUrl:
          "https://www.mdanderson.org/research/departments-labs-institutes/departments-divisions/neurosurgery/faculty-staff.html",
        sourceLabel: "MD Anderson Neurosurgery faculty page (official)",
      },
    ],
  },
  {
    id: "mayo-clinic",
    region: "Midwest",
    name: "Mayo Clinic",
    program: "Brain Tumor Program",
    location: "Rochester, MN (also Phoenix/Scottsdale, AZ and Jacksonville, FL)",
    focus: ["Glioma", "Meningioma", "Pituitary & skull base tumors", "Brain metastases", "Proton beam therapy"],
    url: "https://www.mayoclinic.org/departments-centers/brain-tumor-program/sections/orc-20439724",
    specialists: [],
  },
  {
    id: "ucsf",
    region: "West — California",
    name: "UCSF Medical Center",
    program: "UCSF Brain Tumor Center",
    location: "San Francisco, CA",
    focus: ["Glioma & glioblastoma", "Meningioma", "Pituitary tumors", "Brain mapping", "Clinical trials"],
    url: "https://braintumorcenter.ucsf.edu/",
    specialists: [
      {
        name: "Manish Aghi, M.D., Ph.D.",
        title: "Neurosurgeon; Principal Investigator, UCSF Brain Tumor Research Center",
        focus:
          "Adult brain tumors including astrocytomas, oligodendrogliomas, glioblastomas, meningiomas, and pituitary adenomas; research on glioblastoma treatment resistance and experimental therapies.",
        profileUrl: "https://www.ucsfhealth.org/providers/manish-aghi",
        sourceLabel: "UCSF Health official provider profile",
      },
    ],
  },
  {
    id: "johns-hopkins",
    region: "Mid-Atlantic",
    name: "Johns Hopkins",
    program: "Comprehensive Brain Tumor Center",
    location: "Baltimore, MD",
    focus: ["Glioma", "Meningioma", "Metastatic brain tumors", "Skull base tumors", "LITT & proton therapy"],
    url: "https://www.hopkinsmedicine.org/brain-tumor",
    specialists: [],
  },
  {
    id: "msk",
    region: "Northeast",
    name: "Memorial Sloan Kettering Cancer Center",
    program: "Brain Tumor Center",
    location: "New York, NY",
    focus: ["Primary brain tumors", "Brain metastases", "Neuro-oncology", "Clinical trials"],
    url: "https://www.mskcc.org/research-programs/brain-tumor/patient-care-brain-tumor",
    specialists: [],
  },
  {
    id: "duke",
    region: "South — Southeast",
    name: "Duke University",
    program: "The Preston Robert Tisch Brain Tumor Center at Duke",
    location: "Durham, NC",
    focus: ["Adult and pediatric brain tumors", "Glioblastoma research", "Immunotherapy & genomics", "Clinical trials"],
    url: "https://neurosurgery.duke.edu/divisions",
    specialists: [
      {
        name: "David M. Ashley, MBBS, FRACP, Ph.D.",
        title: "Director, The Preston Robert Tisch Brain Tumor Center; Professor of Neurosurgery, Medicine, Pathology, and Pediatrics",
        focus:
          "Adult and pediatric neuro-oncology; translational research in tumor immunology and the genomics/epigenetics of brain tumors.",
        profileUrl: "https://medschool.duke.edu/profile/david-michael-ashley",
        sourceLabel: "Duke University School of Medicine official profile",
      },
    ],
  },
  {
    id: "dana-farber",
    region: "Northeast",
    name: "Dana-Farber / Brigham and Women's",
    program: "Center for Neuro-Oncology — Dana-Farber Brigham Cancer Center",
    location: "Boston, MA",
    focus: ["Brain and spinal cord tumors", "Image-guided surgery (AMIGO suite)", "Genomic testing & matched trials"],
    url: "https://www.dana-farber.org/cancer-care/types/brain-tumors/treatment",
    specialists: [],
  },
  {
    id: "cleveland-clinic",
    region: "Midwest",
    name: "Cleveland Clinic",
    program: "Rose Ella Burkhardt Brain Tumor & Neuro-Oncology Center",
    location: "Cleveland, OH",
    focus: ["Primary and metastatic brain, spine & nerve tumors", "LITT (NeuroBlate)", "Radiosurgery", "Virtual second opinions"],
    url: "https://my.clevelandclinic.org/departments/neurological/depts/brain-tumor-neuro-oncology",
    specialists: [],
  },
];

export const extraCenters: Center[] = [
  { id:"nyu-langone", region:"Northeast", name:"NYU Langone Health", program:"Brain & Spine Tumor Center — Perlmutter Cancer Center", location:"New York, NY", focus:["Brain & spinal cord tumors","Skull base tumors","Glioma","Brain metastases"], url:"https://nyulangone.org/locations/brain-spine-tumor-center", specialists:[] },
  { id:"mass-general", region:"Northeast", name:"Mass General Brigham", program:"Center for Tumors of the Nervous System — Mass General Brigham Cancer Institute", location:"Boston, MA", focus:["Brain & spinal tumors","Brain metastases tumor board","Pituitary & nerve sheath tumors"], url:"https://www.massgeneralbrigham.org/en/services/tumors-nervous-system", specialists:[] },
  { id:"yale", region:"Northeast", name:"Yale / Smilow Cancer Hospital", program:"Yale Brain Tumor Center — Yale Cancer Center", location:"New Haven, CT", focus:["Primary brain tumors","Genomic profiling","Clinical trials"], url:"https://www.yalemedicine.org/departments/brain-tumor-surgery", specialists:[] },
  { id:"penn", region:"Mid-Atlantic", name:"Penn Medicine", program:"Brain Tumor Center (Troiano Brain Tumor Center) — Abramson Cancer Center", location:"Philadelphia, PA", focus:["Benign, malignant & metastatic brain tumors","Early-phase trials"], url:"https://www.pennmedicine.org/specialties/brain-tumor-care", specialists:[] },
  { id:"northwestern", region:"Midwest", name:"Northwestern Medicine", program:"Lou and Jean Malnati Brain Tumor Institute — Lurie Comprehensive Cancer Center", location:"Chicago, IL", focus:["Brain & spinal cord tumors","Clinical trials"], url:"https://www.cancer.northwestern.edu/types-of-cancer/brain/index.html", specialists:[] },
  { id:"michigan", region:"Midwest", name:"University of Michigan Health", program:"Multidisciplinary Brain Tumor Program / Brain Tumor Clinic", location:"Ann Arbor, MI", focus:["Glioma","Pituitary tumors","Brain metastases","Awake brain surgery"], url:"https://www.uofmhealth.org/our-care/specialties-services/brain-tumor-surgery", specialists:[] },
  { id:"ohio-state", region:"Midwest", name:"Ohio State — The James", program:"Division of Neuro-Oncology — OSU Comprehensive Cancer Center", location:"Columbus, OH", focus:["Brain & spine tumors","Molecular analysis","Neurofibromatosis clinic"], url:"https://wexnermedical.osu.edu/neurological-institute/neurology/divisions/neuro-oncology", specialists:[] },
  { id:"washu-siteman", region:"Midwest", name:"Siteman Cancer Center at WashU Medicine", program:"The Brain Tumor Center at Siteman", location:"St. Louis, MO", focus:["Glioma & glioblastoma","Meningioma","Pituitary tumors","MRI-guided laser therapy"], url:"https://medicine.washu.edu/news/brain-tumor-center-established-at-siteman-cancer-center/", specialists:[] },
  { id:"emory", region:"South — Southeast", name:"Emory Healthcare", program:"Winship Brain Tumor Center — Winship Cancer Institute", location:"Atlanta, GA", focus:["Brain, spine & skull base tumors","Proton therapy","Gamma Knife","Clinical trials"], url:"https://www.emoryhealthcare.org/services/neuro/treatments/brain-skull-tumor", specialists:[] },
  { id:"vanderbilt", region:"South — Southeast", name:"Vanderbilt University Medical Center", program:"Vanderbilt Brain Tumor Center", location:"Nashville, TN", focus:["Brain tumors","Skull base tumors","Pituitary surgery"], url:"https://www.vumc.org/neurosurgerydept/node/156", specialists:[] },
  { id:"uf-health", region:"South — Southeast", name:"UF Health — University of Florida", program:"Preston A. Wells, Jr. Center for Brain Tumor Therapy", location:"Gainesville, FL", focus:["Brain tumor surgery","LITT (high-volume NeuroBlate program)","Radiosurgery","Immunotherapy"], url:"https://braintumors.ufhealth.org/", specialists:[] },
  { id:"barrow", region:"West — Mountain & Southwest", name:"Barrow Neurological Institute", program:"Ivy Brain Tumor Center at Barrow", location:"Phoenix, AZ", focus:["Glioblastoma Phase 0 trials","Brain tumor surgery","Second opinions"], url:"https://www.ivybraintumorcenter.org", specialists:[{ name:"Nader Sanai, M.D.", title:"Francis & Dionne Najafi Chair in Neurosurgical Oncology; Director, Ivy Brain Tumor Center", focus:"Brain tumor surgery for benign and malignant tumors, particularly in high-risk areas; founded and directs the Ivy Brain Tumor Center's Phase 0 clinical trials program.", profileUrl:"https://www.barrowneuro.org/person/nader-sanai-md/", sourceLabel:"Barrow Neurological Institute official profile" }] },
  { id:"uw-seattle", region:"West — Pacific Northwest", name:"UW Medicine / Fred Hutch Cancer Center", program:"Alvord Brain Tumor Center", location:"Seattle, WA", focus:["Primary & metastatic brain tumors","LITT","Gamma Knife","Proton therapy"], url:"https://www.uwmedicine.org/specialties/neurosciences-institute/brain-tumor-care", specialists:[] },
  { id:"huntsman-utah", region:"West — Mountain & Southwest", name:"Huntsman Cancer Institute — University of Utah", program:"Neuro-Oncology / Brain, Spine & Skull Base Cancers — Huntsman Cancer Institute", location:"Salt Lake City, UT", focus:["Brain & spine cancers","LITT","Proton therapy","Clinical trials"], url:"https://healthcare.utah.edu/huntsmancancerinstitute/brain-spine-skull", specialists:[] },
  { id:"cedars-sinai", region:"West — California", name:"Cedars-Sinai", program:"Johnnie L. Cochran, Jr. Brain Tumor Center", location:"Los Angeles, CA", focus:["Complex brain tumors","Skull base & pituitary tumors","Primary & metastatic tumors"], url:"https://www.cedars-sinai.org/programs/neurology-neurosurgery/specialties/brain-tumor.html", specialists:[] },
  { id:"ucsd", region:"West — California", name:"UC San Diego Health", program:"Brain Tumor Care — Moores Cancer Center", location:"San Diego, CA", focus:["Glioma & glioblastoma","Meningioma","Brain metastases","Skull base & pituitary tumors"], url:"https://health.ucsd.edu/care/cancer/cancers-we-treat/brain-tumor/", specialists:[] },
  { id:"ucla-peds", region:"West — California", name:"UCLA Health", program:"Pediatric Brain Tumor Program — UCLA Mattel Children's Hospital / Jonsson Comprehensive Cancer Center", location:"Los Angeles, CA", focus:["Pediatric brain & spinal cord tumors","Precision medicine","Clinical trials (children & young adults)"], url:"https://www.uclahealth.org/medical-services/pediatric-neurosurgery/conditions-treatment/pediatric-brain-tumor-program", specialists:[] },
];
centers.push(...extraCenters);
