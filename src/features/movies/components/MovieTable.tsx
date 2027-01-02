"use client";

import { useTranslations } from "next-intl";
import { Fragment, useState } from "react";
import { Col, Collapse, Row, Table } from "react-bootstrap";
import { TrailerPlayer } from "@/features/trailer/TrailerPlayer";
import type { GeneratedMovie } from "@/types/generation";
import { MovieReviews } from "./MovieReviews";

type MovieTableProps = {
  movies: GeneratedMovie[];
  isLoading: boolean;
};

export function MovieTable({ movies, isLoading }: MovieTableProps) {
  const t = useTranslations("ui");
  const [expanded, setExpanded] = useState<number | null>(null);

  function toggle(index: number) {
    setExpanded((current) => (current === index ? null : index));
  }

  return (
    <Table responsive hover>
      <thead>
        <tr>
          <th>{t("index")}</th>
          <th>{t("title")}</th>
          <th>{t("actors")}</th>
          <th>{t("year")}</th>
          <th>{t("genre")}</th>
        </tr>
      </thead>
      <tbody>
        {movies.length === 0 && !isLoading && (
          <tr>
            <td colSpan={5} className="text-center text-body-secondary py-4">
              {t("empty")}
            </td>
          </tr>
        )}
        {movies.map((movie) => (
          <Fragment key={movie.index}>
            <tr
              role="button"
              tabIndex={0}
              aria-expanded={expanded === movie.index}
              onClick={() => toggle(movie.index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  toggle(movie.index);
                }
              }}
            >
              <td>{movie.index}</td>
              <td>{movie.title}</td>
              <td>{movie.actors.join(", ")}</td>
              <td>{movie.year}</td>
              <td>{movie.genre}</td>
            </tr>
            <tr>
              <td colSpan={5} className="p-0 border-0">
                <Collapse in={expanded === movie.index} mountOnEnter>
                  <div>
                    <Row className="g-3 p-3 m-0 border-bottom">
                      <Col lg={6}>
                        <TrailerPlayer
                          trailer={movie.trailer}
                          active={expanded === movie.index}
                        />
                      </Col>
                      <Col lg={6}>
                        <MovieReviews movie={movie} />
                      </Col>
                    </Row>
                  </div>
                </Collapse>
              </td>
            </tr>
          </Fragment>
        ))}
      </tbody>
    </Table>
  );
}
