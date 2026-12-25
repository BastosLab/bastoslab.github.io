// Lab cards, grouped by section (webpages on top, presentations on bottom).
// To add a card, run: python3 artifacts/tools/add_card.py --subject "..." --desc "..." --url "..."
// Or append one object to this list.
// Schema:
//   subject: card title / topic
//   description: one- or two-line summary
//   url: destination link (https://...)
//   image: path to thumbnail image (e.g. assets/preview.png or https://...)
//   category: "webpage" (top section) or "presentation" (bottom section)
//   tags: optional array of short labels
window.PROJECTS = [
  {subject: "jaxfne docs", name: "jaxfne docs", description: "The documentation of jaxfne for biophysical source-field modeling.", url: "https://jaxfne.readthedocs.io/", image: "../assets/cards/card-jaxfne-docs.jpg", category: "webpage", tags: ["docs"]},
  {subject: "jaxfne replications", name: "jaxfne replications", description: "The replication and validation records of jaxfne.", url: "https://hnxj.github.io/jaxfne/", image: "../assets/cards/card-jaxfne-replications.jpg", category: "webpage", tags: ["replication"]},
  {subject: "jnwb docs", name: "jnwb docs", description: "The documentation of jnwb for dataset-agnostic analysis of Neurodata Without Borders electrophysiology.", url: "https://jnwb.readthedocs.io/", image: "../assets/cards/card-jnwb-docs.jpg", category: "webpage", tags: ["docs"]},
  {subject: "jnwb replications", name: "jnwb replications", description: "The replication and validation records of jnwb.", url: "https://hnxj.github.io/jnwb/", image: "../assets/cards/card-jnwb-replications.jpg", category: "webpage", tags: ["replication"]},
  {subject: "Bastos × Chao Lab Map", name: "Bastos × Chao Lab Map", description: "Shared concepts, people and joint questions for a Bastos and Chao lab collaboration on human Utah-array recordings in M1 and S1.", url: "/collab/bastos-chao/", image: "../assets/cards/card-collab.jpg", category: "webpage", tags: ["collaboration"]},
  {subject: "jnwb: Spike and Field", name: "jnwb: Spike and Field", description: "Spike-field phase coupling by area and epoch from an omission session.", url: "/slides/jnwb/", image: "/slides/jnwb/thumb.png", category: "presentation", tags: ["slides"]},
  {subject: "JaxFNE: Spectrolaminar Dynamics", name: "JaxFNE: Spectrolaminar Dynamics", description: "Tensor-field neural equations, oscillations, and laminar LFP microcircuits.", url: "/slides/jaxfne/", image: "/slides/jaxfne/thumb.png", category: "presentation", tags: ["slides"]},
  {subject: "Cell-type density and the spectrolaminar motif", name: "Cell-type density and the spectrolaminar motif", description: "Preliminary, unpublished results: a density-sized column does not reproduce the primate motif under the tested settings.", url: "/slides/spectrolaminar/", image: "/slides/spectrolaminar/thumb.png", category: "presentation", tags: ["slides"]},
  {subject: "jnwb, interactively", name: "jnwb, interactively", description: "Analysis choices that change the answer, each on a signal with known truth.", url: "https://hnxj.github.io/slides/jnwb-interactive/", image: "../assets/cards/card-jnwb-interactive.jpg", category: "presentation", tags: ["slides"]},
  {subject: "jaxfne, interactively", name: "jaxfne, interactively", description: "From one model neuron to a laminar field readout, with the replication record.", url: "https://hnxj.github.io/slides/jaxfne-interactive/", image: "../assets/cards/card-jaxfne-interactive.jpg", category: "presentation", tags: ["slides"]}
];
