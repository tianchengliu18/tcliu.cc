const paths = {
  home: "M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  research: "M9 3v6L3 19q-1 2 2 2h14q3 0 2-2L15 9V3M7 3h10M7 14h10",
  publications: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14",
  artwork: "M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l6-6 4 4 3-3 5 5M17 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0",
  news: "M6 4h15v15q0 2-2 2H5q-2 0-2-2V8h3m0-4v15q0 2-1 2M10 8h7M10 12h7M10 16h4",
  about: "M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0",
  cv: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h5",
  mail: "M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM3 6l9 7 9-7",
  scholar: "M1 9l11-6 11 6-11 6zM5 12v5q7 6 14 0v-5M22 10v7",
  github: "M9 21v-3q0-2 1-2c-4-.5-7-2-7-7 0-1 .5-2.5 2-4q-.5-1.5 0-3 2 0 4 1a13 13 0 0 1 6 0q2-1 4-1 .5 1.5 0 3c1.5 1.5 2 3 2 4 0 5-3 6.5-7 7q1 0 1 2v3M9 19c-5 1-4-3-7-3",
  search: "M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5",
  panel: "M4 4h16q1 0 1 1v14q0 1-1 1H4q-1 0-1-1V5q0-1 1-1ZM9 4v16",
  close: "M5 5l14 14M19 5 5 19",
  menu: "M3 6h18M3 12h18M3 18h18",
  moon: "M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  external: "M5 19 19 5M6 5h13v13",
};

export function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
