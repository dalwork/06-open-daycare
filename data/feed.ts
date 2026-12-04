import { brand } from "@/config/brand";
import type { FeedData } from "@/types/feed";

export const feedData: FeedData = {
  header: {
    organizationName: "Guardería",
    roomName: brand.roomName,
    greeting: "Buenas, Caro",
    childCount: 12,
    dateLabel: "martes 17 jun",
  },
  posts: [
    {
      id: "mateo-achievement",
      author: { kind: "child", name: "Mateo", initial: "M" },
      kind: "achievement",
      timeLabel: "14:20",
      publishedByLabel: "publicado por vos",
      audienceLabel: "familia de Mateo",
      message:
        "¡Usó el orinal solito por primera vez! Estaba feliz de contárselo a todos. Un gran paso.",
      likeCount: 3,
      commentCount: 1,
    },
    {
      id: "mateo-activity",
      author: { kind: "child", name: "Mateo", initial: "M" },
      kind: "activity",
      timeLabel: "09:40",
      publishedByLabel: "publicado por vos",
      audienceLabel: "familia de Mateo",
      message:
        "Pintamos con témperas esta mañana. Mateo eligió el azul para todo y se concentró un montón mezclando colores.",
      likeCount: 5,
      commentCount: 2,
      photoPlaceholder: { label: "Foto · pintando con témperas" },
    },
    {
      id: "general-announcement",
      author: { kind: "announcement", name: "Anuncio general", icon: "megaphone" },
      kind: "announcement",
      timeLabel: "07:50",
      publishedByLabel: "publicado por vos",
      audienceLabel: "toda la sala",
      message:
        "El viernes salimos al parque por la mañana. Recuerden mandar gorra y una botellita de agua.",
      likeCount: 8,
      commentCount: 0,
    },
  ],
};
