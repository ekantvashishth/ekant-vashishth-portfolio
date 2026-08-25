import * as THREE from "three";
import { WorkTimelinePoint } from "../types";

export const WORK_TIMELINE: WorkTimelinePoint[] = [
  {
    point: new THREE.Vector3(0, 0, 0),
    year: '2025-2029',
    title: 'GLA Uni.',
    subtitle: 'AIML Engineering',
    position: 'right',
  },
  {
    point: new THREE.Vector3(-4, -4, -3),
    year: '2024',
    title: 'XIIth Grade',
    subtitle: 'JNV ALWAR, RAJ. ',
    position: 'left',
  },
  {
    point: new THREE.Vector3(-3, -1, -6),
    year: '2022',
    title: 'Xth Grade',
    subtitle: 'JNV ALWAR, RAJ. ',
    position: 'left',
  },
  {
    point: new THREE.Vector3(0, -1, -10),
    year: '2025-2026',
    title: 'AZ-900',
    subtitle: 'CERTIFIED AZURE FUNDAMENTALS',
    position: 'left',
  },
  {
    point: new THREE.Vector3(1, 1, -12),
    year: new Date().toLocaleDateString('default', { year: 'numeric' }),
    title: 'Living...',
    subtitle: '↓ 288K tokens',
    position: 'right',
  }
]