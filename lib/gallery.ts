import { withBasePath } from "./base-path";

/*
 * GALERIA — para adicionar uma foto ou um vídeo:
 *
 * 1. Copie o arquivo para a pasta public/galeria/ (nome sem espaços nem acentos).
 * 2. Acrescente um item à lista `media`, abaixo. A ordem da lista é a ordem no site.
 *
 *    Foto:
 *      { type: "foto", file: "/galeria/consultorio.jpg", alt: "Descrição da foto" },
 *
 *    Vídeo (MP4; a capa é uma imagem mostrada antes de tocar):
 *      { type: "video", file: "/galeria/atendimento.mp4", poster: "/galeria/atendimento.jpg",
 *        alt: "Descrição do vídeo" },
 *
 * `position` (opcional) ajusta o enquadramento da miniatura, ex.: "center top".
 * Mais detalhes no README.
 */

type BaseItem = {
  /** Path inside public/, starting with "/". */
  file: string;
  /** Description read by screen readers. */
  alt: string;
  position?: string;
};

export type GalleryItem =
  | (BaseItem & { type: "foto" })
  | (BaseItem & { type: "video"; poster?: string });

const media: GalleryItem[] = [
  { type: "foto", file: "/galeria/foto-03.jpg", alt: "Dra. Beatriz Lucárdians abraçando uma menina e sorrindo" },
  { type: "foto", file: "/galeria/foto-07.jpg", alt: "Dra. Beatriz Lucárdians abraçada a um menino, rosto com rosto" },
  {
    type: "video",
    file: "/galeria/video-06.mp4",
    poster: "/galeria/video-06-capa.jpg",
    alt: "Dra. Beatriz Lucárdians com um menino sorridente no colo",
  },
  { type: "foto", file: "/galeria/foto-04.jpg", alt: "Dra. Beatriz Lucárdians com um bebê no colo segurando um balão amarelo" },
  { type: "foto", file: "/galeria/foto-13.jpg", alt: "Dra. Beatriz Lucárdians sorrindo com duas crianças" },
  { type: "foto", file: "/galeria/foto-09.jpg", alt: "Exame de um menino de óculos vermelhos que segura um espelho" },
  {
    type: "video",
    file: "/galeria/video-04.mp4",
    poster: "/galeria/video-04-capa.jpg",
    alt: "Atendimento de uma menina de óculos vermelhos na cadeira odontológica",
  },
  { type: "foto", file: "/galeria/foto-11.jpg", alt: "Menina de óculos vermelhos ao lado da Dra. Beatriz Lucárdians" },
  { type: "foto", file: "/galeria/foto-16.jpg", alt: "Dra. Beatriz Lucárdians com um bebê no colo" },
  { type: "foto", file: "/galeria/foto-29.jpg", alt: "Menina com um certificado ao lado da Dra. Beatriz Lucárdians" },
  {
    type: "video",
    file: "/galeria/video-08.mp4",
    poster: "/galeria/video-08-capa.jpg",
    alt: "Explicação em consulta com uma criança, usando imagens na tela",
  },
  { type: "foto", file: "/galeria/foto-10.jpg", alt: "Dra. Beatriz Lucárdians agachada ao lado de um menino, em frente a uma parede de dentinhos desenhados" },
  { type: "foto", file: "/galeria/foto-20.jpg", alt: "Menina de óculos vermelhos sendo examinada ao lado de um boneco do Batman" },
  { type: "foto", file: "/galeria/foto-31.jpg", alt: "Dra. Beatriz Lucárdians com uma menina e um bebê no sofá" },
  {
    type: "video",
    file: "/galeria/video-01.mp4",
    poster: "/galeria/video-01-capa.jpg",
    alt: "Dra. Beatriz Lucárdians atendendo um menino na cadeira odontológica",
  },
  { type: "foto", file: "/galeria/foto-18.jpg", alt: "Dra. Beatriz Lucárdians com uma menina no cantinho de brincar, com balões" },
  { type: "foto", file: "/galeria/foto-24.jpg", alt: "Modelo de boca e escova usados para ensinar higiene bucal" },
  { type: "foto", file: "/galeria/foto-15.jpg", alt: "Bebê de óculos escuros brancos deitado na cadeira do dentista" },
  {
    type: "video",
    file: "/galeria/video-03.mp4",
    poster: "/galeria/video-03-capa.jpg",
    alt: "Exame dos dentes de um bebê",
  },
  { type: "foto", file: "/galeria/foto-17.jpg", alt: "Dra. Beatriz Lucárdians ao lado de um menino de óculos escuros" },
  { type: "foto", file: "/galeria/foto-12.jpg", alt: "Dra. Beatriz Lucárdians com uma criança que segura um balão amarelo no consultório colorido" },
  { type: "foto", file: "/galeria/foto-05.jpg", alt: "Dra. Beatriz Lucárdians com uma paciente idosa no consultório" },
  {
    type: "video",
    file: "/galeria/video-07.mp4",
    poster: "/galeria/video-07-capa.jpg",
    alt: "Atendimento de uma criança na cadeira odontológica",
  },
  { type: "foto", file: "/galeria/foto-27.jpg", alt: "Dra. Beatriz Lucárdians com duas meninas segurando balões" },
  { type: "foto", file: "/galeria/foto-02.jpg", alt: "Lousa digital com uma mensagem escrita por uma criança no consultório" },
  { type: "foto", file: "/galeria/foto-21.jpg", alt: "Dra. Beatriz Lucárdians com um menino no consultório" },
  {
    type: "video",
    file: "/galeria/video-02.mp4",
    poster: "/galeria/video-02-capa.jpg",
    alt: "Dra. Beatriz Lucárdians conversando com um menino durante a consulta",
  },
  { type: "foto", file: "/galeria/foto-14.jpg", alt: "Dra. Beatriz Lucárdians atendendo uma criança na cadeira odontológica" },
  { type: "foto", file: "/galeria/foto-19.jpg", alt: "Dra. Beatriz Lucárdians agachada abraçando um menino com um balão" },
  { type: "foto", file: "/galeria/foto-25.jpg", alt: "Mão segurando um modelo de gesso com um aparelho odontológico" },
  {
    type: "video",
    file: "/galeria/video-10.mp4",
    poster: "/galeria/video-10-capa.jpg",
    alt: "Atendimento de um menino de óculos vermelhos",
  },
  { type: "foto", file: "/galeria/foto-26.jpg", alt: "Dra. Beatriz Lucárdians atendendo uma criança de óculos escuros" },
  { type: "foto", file: "/galeria/foto-30.jpg", alt: "Dra. Beatriz Lucárdians em uma selfie com duas pacientes" },
  { type: "foto", file: "/galeria/foto-22.jpg", alt: "Conversa da Dra. Beatriz Lucárdians com uma paciente na mesa do consultório" },
  {
    type: "video",
    file: "/galeria/video-05.mp4",
    poster: "/galeria/video-05-capa.jpg",
    alt: "Passeio pelo ambiente do consultório",
  },
  { type: "foto", file: "/galeria/foto-01.jpg", alt: "Atendimento de uma criança com um tigre de pelúcia ao lado da cadeira" },
  { type: "foto", file: "/galeria/foto-28.jpg", alt: "Criança escovando os dentes de um modelo de boca" },
  { type: "foto", file: "/galeria/foto-06.jpg", alt: "Criança de óculos escuros na cadeira do dentista, ao lado de um tigre de pelúcia" },
  {
    type: "video",
    file: "/galeria/video-09.mp4",
    poster: "/galeria/video-09-capa.jpg",
    alt: "Bastidores: limpeza dos óculos de proteção no consultório",
  },
  { type: "foto", file: "/galeria/foto-08.jpg", alt: "Dra. Beatriz Lucárdians atendendo uma criança deitada na cadeira odontológica" },
  { type: "foto", file: "/galeria/foto-23.jpg", alt: "Dra. Beatriz Lucárdians no consultório colorido" },
];

export const galleryItems: GalleryItem[] = media.map((item) => ({
  ...item,
  file: withBasePath(item.file),
  ...(item.type === "video" && item.poster ? { poster: withBasePath(item.poster) } : {}),
}));
