export interface ProjectImage {
  id: string;
  /** Natural aspect ratio (e.g. "4 / 3") so images fill all 5 columns with zero cropping or stretching */
  aspectRatio: string;
  /** Temporary solid color placeholder until real project imagery is supplied */
  placeholderColor: string;
  /** Optional per-image caption for the hybrid readout in columns 10-12 */
  caption?: string;
  alt: string;
}

export interface Project {
  id: string;
  name: string;
  year: string;
  role: string;
  description: string;
  images: ProjectImage[];
}

export const PROJECTS: Project[] = [
  {
    id: "solstice",
    name: "Solstice",
    year: "2026",
    role: "Art Direction, Web",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    images: [
      {
        id: "solstice-01",
        aspectRatio: "4 / 5",
        placeholderColor: "#D6D1C7",
        caption:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus lacinia odio vitae vestibulum.",
        alt: "Solstice placeholder frame 1",
      },
      {
        id: "solstice-02",
        aspectRatio: "16 / 10",
        placeholderColor: "#3A444D",
        caption:
          "Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Integer posuere erat a ante.",
        alt: "Solstice placeholder frame 2",
      },
      {
        id: "solstice-03",
        aspectRatio: "4 / 3",
        placeholderColor: "#B79B82",
        alt: "Solstice placeholder frame 3",
      },
      {
        id: "solstice-04",
        aspectRatio: "3 / 4",
        placeholderColor: "#26282A",
        caption:
          "Nullam id dolor id nibh ultricies vehicula ut id elit. Cras justo odio, dapibus ac facilisis.",
        alt: "Solstice placeholder frame 4",
      },
    ],
  },
  {
    id: "monolith",
    name: "Monolith",
    year: "2025",
    role: "Brand Identity, Print",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.",
    images: [
      {
        id: "monolith-01",
        aspectRatio: "3 / 2",
        placeholderColor: "#8E948C",
        caption:
          "Donec ullamcorper nulla non metus auctor fringilla. Maecenas sed diam eget risus varius blandit.",
        alt: "Monolith placeholder frame 1",
      },
      {
        id: "monolith-02",
        aspectRatio: "1 / 1",
        placeholderColor: "#4A3F35",
        caption:
          "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
        alt: "Monolith placeholder frame 2",
      },
      {
        id: "monolith-03",
        aspectRatio: "16 / 11",
        placeholderColor: "#C8C2B8",
        caption:
          "Aenean lacinia bibendum nulla sed consectetur. Etiam porta sem malesuada magna mollis euismod.",
        alt: "Monolith placeholder frame 3",
      },
      {
        id: "monolith-04",
        aspectRatio: "4 / 5",
        placeholderColor: "#5C6773",
        alt: "Monolith placeholder frame 4",
      },
    ],
  },
  {
    id: "kinetik",
    name: "Kinetik",
    year: "2025",
    role: "Digital Product, Motion",
    description:
      "Curabitur blandit tempus porttitor. Vestibulum id ligula porta felis euismod semper. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.",
    images: [
      {
        id: "kinetik-01",
        aspectRatio: "16 / 10",
        placeholderColor: "#2E3532",
        caption:
          "Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cras mattis consectetur purus sit amet.",
        alt: "Kinetik placeholder frame 1",
      },
      {
        id: "kinetik-02",
        aspectRatio: "4 / 5",
        placeholderColor: "#A95F47",
        caption:
          "Sed posuere consectetur est at lobortis. Aenean eu leo quam pellentesque ornare sem lacinia.",
        alt: "Kinetik placeholder frame 2",
      },
      {
        id: "kinetik-03",
        aspectRatio: "5 / 4",
        placeholderColor: "#D9D6CE",
        caption:
          "Maecenas faucibus mollis interdum. Integer posuere erat a ante venenatis dapibus posuere velit.",
        alt: "Kinetik placeholder frame 3",
      },
    ],
  },
  {
    id: "atelier",
    name: "Atelier",
    year: "2024",
    role: "Editorial, Photography",
    description:
      "Etiam porta sem malesuada magna mollis euismod. Cras mattis consectetur purus sit amet fermentum. Donec sed odio dui. Aenean lacinia bibendum nulla sed consectetur.",
    images: [
      {
        id: "atelier-01",
        aspectRatio: "3 / 4",
        placeholderColor: "#6B7268",
        caption:
          "Vestibulum id ligula porta felis euismod semper. Nulla vitae elit libero, a pharetra augue.",
        alt: "Atelier placeholder frame 1",
      },
      {
        id: "atelier-02",
        aspectRatio: "3 / 2",
        placeholderColor: "#333333",
        alt: "Atelier placeholder frame 2",
      },
      {
        id: "atelier-03",
        aspectRatio: "4 / 3",
        placeholderColor: "#C5B49A",
        caption:
          "Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa.",
        alt: "Atelier placeholder frame 3",
      },
      {
        id: "atelier-04",
        aspectRatio: "16 / 10",
        placeholderColor: "#4E5968",
        caption:
          "Cras justo odio, dapibus ac facilisis in, egestas eget quam. Nullam quis risus eget urna mollis.",
        alt: "Atelier placeholder frame 4",
      },
    ],
  },
  {
    id: "vesper",
    name: "Vesper",
    year: "2024",
    role: "Visual System, Web",
    description:
      "Maecenas sed diam eget risus varius blandit sit amet non magna. Donec id elit non mi porta gravida at eget metus. Duis mollis, est non commodo luctus, nisi erat porttitor ligula.",
    images: [
      {
        id: "vesper-01",
        aspectRatio: "4 / 3",
        placeholderColor: "#7A6A5F",
        caption:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis mollis, est non commodo luctus.",
        alt: "Vesper placeholder frame 1",
      },
      {
        id: "vesper-02",
        aspectRatio: "4 / 5",
        placeholderColor: "#242B35",
        caption:
          "Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis.",
        alt: "Vesper placeholder frame 2",
      },
      {
        id: "vesper-03",
        aspectRatio: "3 / 2",
        placeholderColor: "#BDB9B0",
        caption:
          "Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.",
        alt: "Vesper placeholder frame 3",
      },
    ],
  },
];
