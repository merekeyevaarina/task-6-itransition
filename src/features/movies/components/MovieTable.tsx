import { Table } from "react-bootstrap";
import type { MovieTableProps } from "@/types/components";
import { MovieRow } from "./MovieRow";

export function MovieTable({ movies, text }: MovieTableProps) {
  return (
    <Table responsive hover>
      <thead>
        <tr>
          <th>{text.number}</th>
          <th>{text.title}</th>
          <th>{text.actors}</th>
          <th>{text.year}</th>
          <th>{text.genre}</th>
        </tr>
      </thead>
      <tbody>
        {movies.map((movie) => (
          <MovieRow key={movie.index} movie={movie} text={text} />
        ))}
      </tbody>
    </Table>
  );
}
