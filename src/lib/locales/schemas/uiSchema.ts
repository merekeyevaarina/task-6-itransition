import { z } from "zod";

const label = z.string().min(1);

export const uiSchema = z.object({
  regionName: label,
  region: label,
  seed: label,
  randomSeed: label,
  likes: label,
  reviews: label,
  view: label,
  tableView: label,
  galleryView: label,
  number: label,
  title: label,
  actors: label,
  year: label,
  genre: label,
  details: label,
  hideDetails: label,
  play: label,
  noReviews: label,
  previous: label,
  next: label,
  page: label,
  loading: label,
  loadError: label,
  retry: label,
  stop: label,
  mute: label,
  unmute: label,
  trailerError: label,
});
