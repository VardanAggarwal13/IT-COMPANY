import {
  Boxes, PenTool, Cloud, Landmark, HeartPulse, ShoppingBag, Truck, Layers, ConciergeBell,
  Lightbulb, Users, TrendingUp, Handshake, Code2, Rocket,
} from 'lucide-react';
import { SiGooglecloud, SiGithub, SiDocker, SiKubernetes } from 'react-icons/si';
import { FaAws, FaSalesforce } from 'react-icons/fa6';
import { VscAzure } from 'react-icons/vsc';

export const solutionIcons = { product: Boxes, design: PenTool, cloud: Cloud };

export const industryIcons = {
  fintech: Landmark,
  health: HeartPulse,
  retail: ShoppingBag,
  logistics: Truck,
  saas: Layers,
  hospitality: ConciergeBell,
};

export const whyIcons = { product: Lightbulb, talent: Users, scale: TrendingUp, partner: Handshake };

export const techIcons = {
  aws: FaAws,
  azure: VscAzure,
  gcp: SiGooglecloud,
  github: SiGithub,
  salesforce: FaSalesforce,
  docker: SiDocker,
  k8s: SiKubernetes,
};

export { Code2, Rocket };
