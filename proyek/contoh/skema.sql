CREATE TABLE lowongan (
  id      bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  judul   text NOT NULL,
  tempat  text NOT NULL,
  tanggal date NOT NULL,
  upah    integer NOT NULL CHECK (upah > 0),
  kuota   integer NOT NULL CHECK (kuota > 0)
);

CREATE TABLE lamaran (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  lowongan_id bigint NOT NULL REFERENCES lowongan (id),
  nama        text NOT NULL,
  hp          text NOT NULL,
  status      text NOT NULL DEFAULT 'menunggu'
              CHECK (status IN ('menunggu', 'diterima', 'batal')),
  dibuat      timestamptz NOT NULL DEFAULT now(),
  UNIQUE (lowongan_id, hp)
);

CREATE VIEW papan AS
SELECT l.id, l.judul, l.tempat, l.tanggal, l.upah,
       l.kuota - COUNT(a.id) AS sisa
FROM lowongan l
LEFT JOIN lamaran a
  ON a.lowongan_id = l.id AND a.status <> 'batal'
GROUP BY l.id;
