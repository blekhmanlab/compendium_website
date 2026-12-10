export type Compendium = keyof typeof site;

const site = {
  "human-microbiome-compendium": {
    colors: {
      "primary-hue": 340,
      "secondary-hue": 300,
      "gray-hue": 280,
    },
    title: "Human Microbiome Compendium",
    description:
      "An ongoing project to build a dataset of the human microbiome at an unprecedented scale.",
    url: "https://micro-bio-map.org",
    paper: "https://doi.org/10.1016/j.cell.2024.12.017",
    rPackage: "https://blekhmanlab.github.io/MicroBioMap/",
    data: "https://doi.org/10.5281/zenodo.8186993",
    record: "https://zenodo.org/api/records/8186993",
    microspectiveRecord: "https://zenodo.org/api/records/19631960",
    labs: [
      { text: "Blekhman Lab", url: "http://blekhmanlab.org/" },
      { text: "Greene Lab", url: "http://greenelab.com/" },
      { text: "Davis Lab", url: "https://seandavi.github.io/" },
      { text: "Albert Lab", url: "https://albert-lab.org/" },
    ],
    groups: [
      {
        image: "chicago.png",
        text: "University of Chicago | Section of Genetic Medicine",
        url: "https://medicine.uchicago.edu/sections/genetic-medicine/",
      },
      {
        image: "colorado.png",
        text: "University of Colorado | Department of Biomedical Informatics",
        url: "https://medschool.cuanschutz.edu/dbmi",
      },
      {
        image: "minnesota.png",
        text: "University of Minnesota | Department of Genetics, Cell Biology, and Development",
        url: "https://cbs.umn.edu/gcd",
      },
    ],
  },
  "meta-g-compendium": {
    colors: {
      "primary-hue": 240,
      "secondary-hue": 200,
      "gray-hue": 240,
    },
    title: "Meta G Compendium",
    description:
      "An ongoing initiative bringing together human gut metagenomes from around the world into the largest atlas of its kind to date.",
    url: "https://micro-bio-map.org",
    paper: "https://fake-link.com",
    rPackage: "https://fake-link.com",
    data: "https://doi.org/12345",
    record: "https://zenodo.org/api/records/21275719",
    labs: [{ text: "Poyet & Groussin Labs", url: "http://blekhmanlab.org/" }],
    groups: [
      {
        image: "pmi.png",
        text: "Precision Medicine in Chronic Inflammation",
        url: "https://www.precisionmedicine.de/",
      },
      {
        image: "cau.png",
        text: "Kiel University (Christian-Albrechts-Universität zu Kiel) | Kiel Metaorganism Center",
        url: "https://www.uni-kiel.de/en/centres/kmc",
      },
      {
        image: "iem.png",
        text: "Institute of Experimental Medicine",
        url: "https://www.iem.uni-kiel.de/",
      },
      {
        image: "gmbc.png",
        text: "Global Microbiome Conservancy",
        url: "https://microbiomeconservancy.org/",
      },
      {
        image: "mi-target.png",
        text: "The Microbiome as a Therapeutic Target in Inflammatory Bowel Diseases",
        url: "https://www.mitarget.org/",
      },
      {
        image: "ikmb.png",
        text: "Institute of Clinical Molecular Biology",
        url: "https://www.ikmb.uni-kiel.de/",
      },
    ],
  },
};

export default site;
