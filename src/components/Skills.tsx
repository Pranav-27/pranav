import { AccordionApp, type AccordionItemData } from "@/components/watermelon/card-split-accordian";
import { Braces, Cpu, Cloud, Layers } from "lucide-react";
import { skills } from "@/data/site";

const icons = [
  <Braces key="b" size={22} aria-hidden="true" />,
  <Cpu key="c" size={22} aria-hidden="true" />,
  <Cloud key="d" size={22} aria-hidden="true" />,
  <Layers key="l" size={22} aria-hidden="true" />,
];

export default function Skills() {
  const items: AccordionItemData[] = skills.map((s, i) => ({ ...s, icon: icons[i] }));
  return <AccordionApp items={items} />;
}
