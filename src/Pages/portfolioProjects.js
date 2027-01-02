
const imageFiles = import.meta.glob(
  "../assets/images/portfolio/*.{png,jpg,jpeg,webp,avif}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// Company-wise project details and categories
const projectDetails = {
  "all4youworkforce": {
    title: "All4YouWorkForce",
    category: "Workforce & Recruitment",
  },

  "berry-group-sia": {
    title: "Berry Group SIA",
    category: "Professional Services",
  },

  "best-wild-africa": {
    title: "Best Wild Africa",
    category: "Travel & Tourism",
  },

  "emruka": {
    title: "Emruka",
    category: "Industrial & Engineering",
  },

  "hidaya-africa-tours": {
    title: "Hidaya Africa Tours",
    category: "Travel & Tourism",
  },

  "latasia-international": {
    title: "LatAsia International",
    category: "Workforce & Recruitment",
  },

  "photography-tours": {
    title: "Photography Tours",
    category: "Travel & Tourism",
  },

  "reach-europe": {
    title: "Reach Europe",
    category: "Professional Services",
  },

  "safaritide": {
    title: "SafariTide",
    category: "Travel & Tourism",
  },

  "synergy-engineering": {
    title: "Synergy Engineering",
    category: "Industrial & Engineering",
  },

  "take2tours": {
    title: "Take2Tours",
    category: "Travel & Tourism",
  },

  "urban-carrental": {
    title: "Urban Car Rental",
    category: "Travel & Tourism",
  },

  "vatsalya-construction": {
    title: "Vatsalya Construction",
    category: "Industrial & Engineering",
  },
};

// Convert filenames into a consistent format
function normalizeFilename(filename) {
  return filename
    .split("/")
    .pop()
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

// Automatically connect images with project details
const portfolioProjects = Object.entries(imageFiles)
  .map(([path, image]) => {
    const filename = path.split("/").pop();
    const normalizedName = normalizeFilename(filename);

    const project = Object.entries(projectDetails).find(
      ([key]) => normalizeFilename(key) === normalizedName
    );

    if (!project) return null;

    const [id, details] = project;

    return {
      id,
      title: details.title,
      category: details.category,
      image,
    };
  })
  .filter(Boolean);

// Categories used in Who We Help page
export const portfolioCategories = [
  "All Projects",
  "Travel & Tourism",
  "Workforce & Recruitment",
  "Professional Services",
  "Industrial & Engineering",
  "Other Services",
];

export default portfolioProjects;
