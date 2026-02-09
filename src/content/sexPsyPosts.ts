export type SexPsyPost = {
  slug: string;        // URL 最后一段
  title: string;
  desc: string;
  date: string;        // YYYY-MM-DD
  tag: "emotion" | "relationship" | "sex";
};

export const sexPsyPosts: SexPsyPost[] = [
  {
    slug: "emotion-regulation",
    title: "为什么很多关系问题，本质是情绪调节失败？",
    desc: "从情绪调节的角度，理解亲密关系中的反复争吵与拉扯。",
    date: "2026-02-09",
    tag: "emotion",
  },
  {
    slug: "sexual-communication",
    title: "性与亲密：为什么“想要”常常说不出口？",
    desc: "从羞耻、边界与沟通谈起，理解性在关系中的位置。",
    date: "2026-02-09",
    tag: "sex",
  },
];