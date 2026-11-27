/**
 * Lista oficial de precios ZEISS para Ecuador.
 * Fuente: "Lista de precios Ecuador PVP - Junio 2025" (ZEISS Vision Care Ecuador).
 * Precios de venta sugeridos al público en USD por par, sin IVA.
 *
 * `null` = combinación no disponible en ese material.
 */

export type Price = number | null;

export type ZeissRow = {
  color: string;
  coat: string;
  v: Price[];
};

export type ZeissBlock = {
  idx: string;
  mat: string;
  rows: ZeissRow[];
};

export type ZeissDesign = {
  label: string;
  hint?: string;
};

export type ZeissFamily = {
  id: string;
  label: string;
  brand: string;
  desc: string;
  designs: ZeissDesign[];
  /** Índices de columna del bloque de origen que usa esta familia. */
  cols: number[];
  blocks: ZeissBlock[];
};

const N = null;

/* ────────────────────────────────────────────────────────────────────────────
   ZEISS Lentes de precisión — Progresivos Precision · OfficeLens · Visión Sencilla
   9 columnas: Ind.2 | P.Superb | P.Plus | P.Pure | OL.Individual | OL.Superb | OL.Plus | VS.Individual | VS.Superb
   ──────────────────────────────────────────────────────────────────────────── */

const precisionBlocks: ZeissBlock[] = [
  {
    idx: "1.74",
    mat: "MR174 · UV Protect",
    rows: [
      { color: "Clear BlueGuard UV", coat: "DuraVision® Gold UV", v: [1006, 917, 827, 737, 677, 638, 598, 632, 577] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Platinum UV", v: [958, 873, 788, 702, 645, 607, 569, 602, 549] },
      { color: "Clear UV", coat: "DuraVision® DriveSafe UV", v: [N, N, N, N, N, N, N, N, N] },
      { color: "Clear UV", coat: "DuraVision® Platinum UV", v: [934, 849, 763, 678, 621, 583, 545, 578, 525] },
    ],
  },
  {
    idx: "1.67",
    mat: "MR7 · UV Protect",
    rows: [
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Gold UV", v: [882, 795, 708, 621, N, N, N, 528, 474] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® DriveSafe UV", v: [N, N, N, N, N, N, N, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® AntiVirus Platinum UV", v: [882, 795, 708, 621, N, N, N, 528, 474] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® BlueProtect UV", v: [N, N, N, N, N, N, N, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Platinum UV / DV Flash UV", v: [859, 772, 685, 598, N, N, N, 505, 451] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Silver UV", v: [820, 733, 646, 559, N, N, N, 465, 412] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Chrome UV", v: [N, 697, 610, 523, N, N, N, N, 376] },
      { color: "PhotoFusion X BlueGuard UV", coat: "Hart", v: [729, 643, 555, 468, N, N, N, 375, 322] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Gold UV", v: [768, 684, 600, 516, 460, 422, 385, 417, 365] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® AntiVirus Platinum UV", v: [768, 684, 600, 516, 460, 422, 385, 417, 365] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Platinum UV", v: [745, 661, 576, 492, 436, 399, 361, 394, 342] },
      { color: "Clear UV", coat: "DuraVision® Gold UV", v: [757, 669, 580, 492, 436, 399, 361, 394, 342] },
      { color: "Clear UV", coat: "DuraVision® DriveSafe UV", v: [N, N, N, N, N, N, N, N, N] },
      { color: "Clear UV", coat: "DuraVision® BlueProtect UV", v: [745, 661, 576, 492, 436, 399, 361, 394, 342] },
      { color: "Clear UV", coat: "DuraVision® Platinum UV / DV Flash UV", v: [721, 637, 553, 469, 412, 375, 337, 370, 318] },
      { color: "Clear UV", coat: "DuraVision® Silver UV / DV Sun UV", v: [680, 596, 512, 428, 371, 334, 297, 329, 277] },
      { color: "Clear UV", coat: "DuraVision® Chrome UV", v: [N, 558, 474, 390, 334, 297, 259, N, 239] },
      { color: "Clear UV", coat: "Hart", v: [587, 503, 419, 334, 278, 241, 203, 235, 184] },
    ],
  },
  {
    idx: "1.6",
    mat: "MR8 · UV Protect",
    rows: [
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Gold UV", v: [813, 727, 641, 556, N, N, N, 463, 411] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® DriveSafe UV", v: [N, N, N, N, N, N, N, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® AntiVirus Platinum UV", v: [813, 727, 641, 556, N, N, N, 463, 411] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® BlueProtect UV", v: [N, N, N, N, N, N, N, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Platinum UV / DV Flash UV", v: [790, 704, 619, 533, N, N, N, 441, 388] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Silver UV", v: [752, 666, 580, 494, N, N, N, 402, 349] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Chrome UV", v: [N, 630, 544, 459, N, N, N, N, 314] },
      { color: "PhotoFusion X BlueGuard UV", coat: "Hart", v: [663, 577, 491, 405, N, N, N, 313, 261] },
      { color: "Polarizado", coat: "DuraVision® Gold UV", v: [765, 682, 599, 515, N, N, N, 423, 374] },
      { color: "Polarizado", coat: "DuraVision® DriveSafe UV", v: [N, N, N, N, N, N, N, N, N] },
      { color: "Polarizado", coat: "DuraVision® Silver UV / DV Sun UV", v: [704, 620, 537, 454, N, N, N, 362, 312] },
      { color: "Polarizado", coat: "Hart", v: [615, 532, 448, 365, N, N, N, 273, 223] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Gold UV", v: [718, 633, 549, 465, 409, 371, 334, 366, 314] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® AntiVirus Platinum UV", v: [718, 633, 549, 465, 409, 371, 334, 366, 314] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Platinum UV", v: [694, 610, 525, 441, 385, 348, 310, 342, 291] },
      { color: "Clear UV", coat: "DuraVision® Gold UV", v: [703, 615, 527, 441, 385, 348, 310, 342, 291] },
      { color: "Clear UV", coat: "DuraVision® DriveSafe UV", v: [N, N, N, N, N, N, N, N, N] },
      { color: "Clear UV", coat: "DuraVision® BlueProtect UV", v: [694, 610, 525, 441, 385, 348, 310, 342, 291] },
      { color: "Clear UV", coat: "DuraVision® Platinum UV / DV Flash UV", v: [670, 586, 502, 417, 361, 324, 287, 319, 267] },
      { color: "Clear UV", coat: "DuraVision® Silver UV / DV Sun UV", v: [629, 545, 461, 376, 320, 283, 246, 278, 226] },
      { color: "Clear UV", coat: "DuraVision® Chrome UV", v: [N, 508, 424, 339, 283, 246, 208, N, 189] },
      { color: "Clear UV", coat: "Hart", v: [535, 451, 367, 283, 227, 189, 152, 185, 132] },
    ],
  },
  {
    idx: "1.59",
    mat: "Policarbonato · UV Protect",
    rows: [
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Gold UV", v: [773, 686, 599, 512, N, N, N, 419, 365] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® DriveSafe UV", v: [N, N, N, N, N, N, N, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® BlueProtect UV", v: [N, N, N, N, N, N, N, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Platinum UV", v: [736, 653, 571, 488, N, N, N, 399, 348] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Silver UV", v: [698, 616, 533, 450, N, N, N, 361, 310] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Chrome UV", v: [N, 581, 498, 416, N, N, N, N, 276] },
      { color: "PhotoFusion X BlueGuard UV", coat: "Hart", v: [613, 530, 447, 364, N, N, N, 275, 224] },
      { color: "Polarizado", coat: "DuraVision® Gold UV", v: [705, 618, 531, 444, N, N, N, 347, 296] },
      { color: "Polarizado", coat: "DuraVision® DriveSafe UV", v: [N, N, N, N, N, N, N, N, N] },
      { color: "Polarizado", coat: "DuraVision® Silver UV / DV Sun UV", v: [652, 572, 491, 411, N, N, N, 322, 274] },
      { color: "Polarizado", coat: "Hart", v: [567, 486, 406, 325, N, N, N, 236, 188] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Gold UV", v: [669, 586, 502, 418, 362, 325, 288, 320, 268] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Platinum UV", v: [650, 569, 487, 406, 351, 315, 279, 310, 260] },
      { color: "Clear UV", coat: "DuraVision® Gold UV", v: [658, 573, 487, 406, 351, 315, 279, 310, 260] },
      { color: "Clear UV", coat: "DuraVision® DriveSafe UV", v: [N, N, N, N, N, N, N, N, N] },
      { color: "Clear UV", coat: "DuraVision® BlueProtect UV", v: [650, 569, 487, 406, 351, 315, 279, 310, 260] },
      { color: "Clear UV", coat: "DuraVision® Platinum UV", v: [627, 546, 464, 383, 328, 292, 256, 287, 237] },
      { color: "Clear UV", coat: "DuraVision® Silver UV", v: [588, 506, 425, 344, 289, 253, 217, 248, 198] },
      { color: "Clear UV", coat: "DuraVision® Chrome UV", v: [N, 470, 389, 307, 253, 217, 181, N, 162] },
      { color: "Clear UV", coat: "Hart", v: [497, 416, 335, 253, 199, 163, 127, 158, 107] },
    ],
  },
  {
    idx: "1.5",
    mat: "CR39 · UV Protect",
    rows: [
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Platinum UV / DV Flash UV", v: [750, 664, 578, 493, N, N, N, 401, 348] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Silver UV", v: [711, 625, 539, 454, N, N, N, 362, 309] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Chrome UV", v: [N, 590, 504, 418, N, N, N, N, 273] },
      { color: "PhotoFusion X BlueGuard UV", coat: "Hart", v: [622, 536, 450, 365, N, N, N, 273, 220] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Platinum UV", v: [655, 571, 486, 402, 346, 309, 271, 303, 252] },
      { color: "Clear UV", coat: "DuraVision® Platinum UV / DV Flash UV", v: [631, 547, 462, 378, 322, 285, 247, 280, 228] },
      { color: "Clear UV", coat: "DuraVision® Silver UV / DV Sun UV", v: [590, 506, 422, 337, 281, 244, 207, 239, 187] },
      { color: "Clear UV", coat: "DuraVision® Chrome UV", v: [N, 469, 384, 300, 244, 207, 169, N, 150] },
      { color: "Clear UV", coat: "Hart", v: [497, 412, 328, 244, 188, 150, 113, 146, 93] },
    ],
  },
];

export const precisionFamilies: ZeissFamily[] = [
  {
    id: "progresivos",
    label: "Progresivos",
    brand: "ZEISS Progresivos Precision",
    desc: "Progresivos de precisión con diseño FreeForm: visión nítida de lejos, intermedios y cerca con adaptación rápida.",
    designs: [
      { label: "Individual 2", hint: "Diseño individual, 100 % personalizado" },
      { label: "Precision Superb", hint: "Máximo campo de visión" },
      { label: "Precision Plus", hint: "Equilibrio visión / precio" },
      { label: "Precision Pure", hint: "Acceso a la gama Precision" },
    ],
    cols: [0, 1, 2, 3],
    blocks: precisionBlocks,
  },
  {
    id: "ocupacionales",
    label: "Ocupacionales",
    brand: "ZEISS Ocupacionales OfficeLens",
    desc: "Lentes ocupacionales con Tecnología Digital Inside® y Distancia Intermedia Máxima: pantallas, oficina y lectura sin fatiga.",
    designs: [
      { label: "OfficeLens Individual", hint: "Personalizado a tu puesto de trabajo" },
      { label: "OfficeLens Superb", hint: "Campo intermedio amplio" },
      { label: "OfficeLens Plus", hint: "Gama de entrada ocupacional" },
    ],
    cols: [4, 5, 6],
    blocks: precisionBlocks,
  },
  {
    id: "vision-sencilla",
    label: "Visión sencilla",
    brand: "ZEISS Visión Sencilla Precision",
    desc: "Monofocales de precisión FreeForm con ZEISS BlueGuard: más finos, más planos y con protección UV completa.",
    designs: [
      { label: "Individual", hint: "Optimizado punto por punto" },
      { label: "Superb", hint: "Monofocal de alto rendimiento" },
    ],
    cols: [7, 8],
    blocks: precisionBlocks,
  },
];

/* ────────────────────────────────────────────────────────────────────────────
   ZEISS Light 2 — Progresivos Light 2 + Digital Light 2
   6 columnas: 3Dve | 3Dv | 3D | D (14-18) | Digital 3Dve | Digital 3D
   ──────────────────────────────────────────────────────────────────────────── */

const lightBlocks: ZeissBlock[] = [
  {
    idx: "1.67",
    mat: "MR7 · UV Protect",
    rows: [
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Gold UV", v: [674, 606, 566, 540, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® AntiVirus Platinum UV", v: [674, 606, 566, 540, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Platinum UV / DV Flash UV", v: [650, 583, 541, 516, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Silver UV", v: [609, 541, 500, 475, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Chrome UV", v: [571, 503, 463, 437, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "Hart", v: [515, 447, 406, 381, N, N] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Gold UV", v: [514, 457, 420, 400, 457, 400] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® AntiVirus Platinum UV", v: [514, 457, 420, 400, 457, 400] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Platinum UV", v: [490, 433, 396, 376, 433, 376] },
      { color: "Clear UV", coat: "DuraVision® Gold UV", v: [490, 433, 396, 376, 433, 376] },
      { color: "Clear UV", coat: "DuraVision® BlueProtect UV", v: [490, 433, 396, 376, 433, 376] },
      { color: "Clear UV", coat: "DuraVision® Platinum UV / DV Flash UV", v: [466, 410, 372, 353, 410, 353] },
      { color: "Clear UV", coat: "DuraVision® Silver UV / DV Sun UV", v: [426, 369, 332, 312, 369, 312] },
      { color: "Clear UV", coat: "DuraVision® Chrome UV", v: [388, 332, 294, 275, 332, 275] },
      { color: "Clear UV", coat: "Hart", v: [333, 276, 239, 219, 276, 219] },
    ],
  },
  {
    idx: "1.6",
    mat: "MR8 · UV Protect",
    rows: [
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Gold UV", v: [609, 542, 503, 477, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® AntiVirus Platinum UV", v: [609, 542, 503, 477, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Platinum UV / DV Flash UV", v: [585, 518, 479, 453, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Silver UV", v: [544, 478, 438, 412, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Chrome UV", v: [507, 441, 401, 375, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "Hart", v: [452, 385, 346, 319, N, N] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Gold UV", v: [458, 401, 378, 361, 401, 361] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® AntiVirus Platinum UV", v: [458, 401, 378, 361, 401, 361] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Platinum UV", v: [434, 378, 354, 337, 378, 337] },
      { color: "Clear UV", coat: "DuraVision® Gold UV", v: [434, 378, 354, 337, 378, 337] },
      { color: "Clear UV", coat: "DuraVision® BlueProtect UV", v: [434, 378, 354, 337, 378, 337] },
      { color: "Clear UV", coat: "DuraVision® Platinum UV / DV Flash UV", v: [410, 354, 330, 313, 354, 313] },
      { color: "Clear UV", coat: "DuraVision® Silver UV / DV Sun UV", v: [370, 313, 289, 273, 313, 273] },
      { color: "Clear UV", coat: "DuraVision® Chrome UV", v: [333, 276, 252, 235, 276, 235] },
      { color: "Clear UV", coat: "Hart", v: [277, 220, 196, 180, 220, 180] },
    ],
  },
  {
    idx: "1.59",
    mat: "Policarbonato · UV Protect",
    rows: [
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Gold UV", v: [565, 497, 457, 430, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Platinum UV", v: [538, 473, 435, 410, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Silver UV", v: [498, 434, 396, 371, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Chrome UV", v: [463, 398, 360, 335, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "Hart", v: [409, 344, 306, 281, N, N] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Gold UV", v: [403, 347, 307, 280, 347, 280] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Platinum UV", v: [392, 337, 298, 272, 337, 272] },
      { color: "Clear UV", coat: "DuraVision® Gold UV", v: [392, 337, 298, 272, 337, 272] },
      { color: "Clear UV", coat: "DuraVision® BlueProtect UV", v: [392, 337, 298, 272, 337, 272] },
      { color: "Clear UV", coat: "DuraVision® Platinum UV", v: [369, 314, 275, 249, 314, 249] },
      { color: "Clear UV", coat: "DuraVision® Silver UV", v: [329, 275, 235, 210, 275, 210] },
      { color: "Clear UV", coat: "DuraVision® Chrome UV", v: [294, 239, 200, 173, 239, 173] },
      { color: "Clear UV", coat: "Hart", v: [239, 185, 146, 120, 185, 120] },
    ],
  },
  {
    idx: "1.5",
    mat: "CR39 · UV Protect",
    rows: [
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Platinum UV / DV Flash UV", v: [512, 446, 406, 380, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Silver UV", v: [472, 405, 366, 340, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® Chrome UV", v: [435, 368, 329, 303, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "Hart", v: [379, 312, 273, 247, N, N] },
      { color: "Clear BlueGuard UV", coat: "DuraVision® Platinum UV", v: [380, 323, 287, 272, 323, 272] },
      { color: "Clear UV", coat: "DuraVision® Platinum UV / DV Flash UV", v: [356, 300, 264, 248, 300, 248] },
      { color: "Clear UV", coat: "DuraVision® Silver UV / DV Sun UV", v: [316, 259, 223, 207, 259, 207] },
      { color: "Clear UV", coat: "DuraVision® Chrome UV", v: [278, 222, 186, 170, 222, 170] },
      { color: "Clear UV", coat: "Hart", v: [223, 166, 130, 114, 166, 114] },
    ],
  },
];

export const lightFamilies: ZeissFamily[] = [
  {
    id: "light2",
    label: "Progresivos Light 2",
    brand: "ZEISS Progresivos Light 2",
    desc: "Progresivos de nueva generación con zona de lectura ampliada y adaptación inmediata. Cuatro variantes según tu ritmo visual.",
    designs: [
      { label: "3Dve", hint: "Parámetros de uso · máxima personalización" },
      { label: "3Dv", hint: "Corredor variable" },
      { label: "3D", hint: "Corredor 14-16-18 mm" },
      { label: "D", hint: "Corredor 14-18 mm" },
    ],
    cols: [0, 1, 2, 3],
    blocks: lightBlocks,
  },
  {
    id: "digital-light2",
    label: "Digital Light 2",
    brand: "ZEISS Digital Light 2",
    desc: "Lentes para trabajo en pantallas y visión intermedia, con zona de cerca reforzada y diseño Digital Inside®.",
    designs: [
      { label: "3Dve", hint: "Parámetros de uso" },
      { label: "3D", hint: "Diseño estándar" },
    ],
    cols: [4, 5],
    blocks: lightBlocks,
  },
];

/* ────────────────────────────────────────────────────────────────────────────
   ZEISS Especialidades — DriveSafe · EnergizeMe · MyoCare
   8 columnas: DS Ind.Prog | DS Prog | DS Ind.VS | DS VS | EZM Prog | EZM Digital | EZM VS | MyoCare VS
   ──────────────────────────────────────────────────────────────────────────── */

const specialtyBlocks: ZeissBlock[] = [
  {
    idx: "1.74",
    mat: "MR174 · UV Protect",
    rows: [
      { color: "Clear UV", coat: "DuraVision® DriveSafe UV", v: [958, 873, 602, 549, N, N, N, N] },
    ],
  },
  {
    idx: "1.67",
    mat: "MR7 · UV Protect",
    rows: [
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® DriveSafe UV", v: [882, 795, 528, 474, N, N, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® BlueProtect UV", v: [N, N, N, N, 598, 511, 474, N] },
      { color: "Clear UV", coat: "DuraVision® DriveSafe UV", v: [745, 661, 394, 342, N, N, N, N] },
      { color: "Clear UV", coat: "DuraVision® BlueProtect UV", v: [N, N, N, N, 469, 371, 342, N] },
    ],
  },
  {
    idx: "1.6",
    mat: "MR8 · UV Protect",
    rows: [
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® DriveSafe UV", v: [813, 727, 463, 411, N, N, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® BlueProtect UV", v: [N, N, N, N, 533, 447, 411, N] },
      { color: "Polarizado", coat: "DuraVision® DriveSafe UV", v: [743, 659, 400, 351, N, N, N, N] },
      { color: "Clear UV", coat: "DuraVision® DriveSafe UV", v: [694, 610, 342, 291, N, N, N, N] },
      { color: "Clear UV", coat: "DuraVision® BlueProtect UV", v: [N, N, N, N, 417, 320, 291, N] },
    ],
  },
  {
    idx: "1.59",
    mat: "Policarbonato · UV Protect",
    rows: [
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® DriveSafe UV", v: [758, 675, 420, 370, N, N, N, N] },
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® BlueProtect UV", v: [N, N, N, N, 488, 405, 370, N] },
      { color: "Polarizado", coat: "DuraVision® DriveSafe UV", v: [690, 610, 360, 312, N, N, N, N] },
      { color: "Clear UV", coat: "DuraVision® DriveSafe UV", v: [650, 568, 310, 260, N, N, N, N] },
      { color: "Clear UV", coat: "DuraVision® BlueProtect UV", v: [N, N, N, N, 383, 289, 261, N] },
      { color: "Clear UV", coat: "DuraVision® Platinum UV", v: [N, N, N, N, N, N, N, 254] },
    ],
  },
  {
    idx: "1.5",
    mat: "CR39 · UV Protect",
    rows: [
      { color: "PhotoFusion X BlueGuard UV", coat: "DuraVision® BlueProtect UV", v: [N, N, N, N, 493, 407, 371, N] },
    ],
  },
];

export const specialtyFamilies: ZeissFamily[] = [
  {
    id: "drivesafe",
    label: "DriveSafe",
    brand: "ZEISS DriveSafe",
    desc: "Lentes optimizados para conducir: reducen el deslumbramiento nocturno y el cansancio visual al volante.",
    designs: [
      { label: "Individual Progresivo", hint: "100 % personalizado" },
      { label: "Progresivo", hint: "Diseño progresivo estándar" },
      { label: "Individual Visión Sencilla", hint: "Monofocal personalizado" },
      { label: "Visión Sencilla", hint: "Monofocal estándar" },
    ],
    cols: [0, 1, 2, 3],
    blocks: specialtyBlocks,
  },
  {
    id: "energizeme",
    label: "EnergizeMe",
    brand: "ZEISS EnergizeMe",
    desc: "Geometría que complementa la Tecnología Digital Inside® y DuraVision BlueProtect para quienes viven frente a pantallas.",
    designs: [
      { label: "Progresivos", hint: "Visión de lejos a cerca" },
      { label: "Digital", hint: "Pantallas y distancia intermedia" },
      { label: "Visión Sencilla", hint: "Monofocal con BlueProtect" },
    ],
    cols: [4, 5, 6],
    blocks: specialtyBlocks,
  },
  {
    id: "myocare",
    label: "MyoCare",
    brand: "ZEISS MyoCare",
    desc: "Lentes con estructuras C.A.R.E.® para el manejo de la progresión de miopía en niños y adolescentes.",
    designs: [{ label: "Visión Sencilla", hint: "Para niños de 6 a 13 años" }],
    cols: [7],
    blocks: specialtyBlocks,
  },
];

/* ────────────────────────────────────────────────────────────────────────────
   Lentes pre-fabricados (terminados)
   ──────────────────────────────────────────────────────────────────────────── */

export type FinishedTable = {
  id: string;
  title: string;
  subtitle: string;
  coatings: string[];
  rows: { idx: string; mat: string; color: string; v: Price[] }[];
  extra?: { label: string; value: number };
};

export const finishedTables: FinishedTable[] = [
  {
    id: "clearview",
    title: "ZEISS ClearView BlueGuard",
    subtitle: "Lentes terminados · DuraVision® Premium UV",
    coatings: ["Chrome UV", "Silver UV", "Platinum UV"],
    rows: [
      { idx: "1.67", mat: "MR7 · UV Protect", color: "ClearView BlueGuard UV", v: [N, N, 161] },
      { idx: "1.6", mat: "MR8 · UV Protect", color: "ClearView PhotoFusion® X ExtraGrey BlueGuard UV", v: [N, N, 236] },
      { idx: "1.6", mat: "MR8 · UV Protect", color: "ClearView PhotoFusion® X Grey BlueGuard UV", v: [N, N, 236] },
      { idx: "1.6", mat: "MR8 · UV Protect", color: "ClearView BlueGuard UV", v: [N, N, 136] },
      { idx: "1.59", mat: "Policarbonato · UV Protect", color: "ClearView BlueGuard UV", v: [N, 116, N] },
      { idx: "1.5", mat: "CR39 · UV Protect", color: "ClearView BlueGuard UV", v: [110, N, N] },
    ],
  },
  {
    id: "duravision",
    title: "ZEISS DuraVision® Premium UV",
    subtitle: "Lentes terminados · sin prescripción",
    coatings: ["Chrome UV", "Silver UV", "Platinum UV", "BlueProtect UV", "DriveSafe UV"],
    rows: [
      { idx: "1.67", mat: "MR7 · UV Protect", color: "Clear UV", v: [N, N, 134, N, N] },
      { idx: "1.6", mat: "MR8 · UV Protect", color: "Clear UV", v: [N, N, N, N, 122] },
      { idx: "1.6", mat: "MR8 · UV Protect", color: "Clear UV", v: [N, N, 113, N, N] },
      { idx: "1.6", mat: "MR8 · UV Protect", color: "Clear UV", v: [N, N, 103, N, N] },
      { idx: "1.59", mat: "Policarbonato · UV Protect", color: "PhotoFusion® X ExtraGrey BlueGuard UV", v: [N, N, 199, N, N] },
      { idx: "1.59", mat: "Policarbonato · UV Protect", color: "Clear UV", v: [N, 86, N, N, N] },
      { idx: "1.5", mat: "CR39 · UV Protect", color: "Clear UV", v: [43, N, N, N, N] },
    ],
    extra: { label: "ZEISS Shield Neutro (lente terminado)", value: 67 },
  },
];

/* ────────────────────────────────────────────────────────────────────────────
   Suplementos
   ──────────────────────────────────────────────────────────────────────────── */

export const solarSupplements = {
  /** Coloraciones disponibles sobre lentes Clear / PhotoFusion X. */
  colors: {
    headers: ["Unicolor / Degradados", "AdaptiveSun", "Skylet", "SkyPol", "Filtros especializados"],
    rows: [
      { label: "1.67 Clear", v: [34, 222, 128, N, N] },
      { label: "1.6 Polarizado", v: [N, N, N, 99, N] },
      { label: "1.6 Clear", v: [16, 195, 94, N, N] },
      { label: "1.5 Clear", v: [14, 167, 54, N, 160] },
    ] as { label: string; v: Price[] }[],
  },
  /** Tratamientos solares con equivalencia de precio (sin suplemento extra). */
  included: [
    "Clear UV · DuraVision® Flash / DuraVision® Platinum",
    "PhotoFusion® X · DuraVision® Flash / DuraVision® Platinum",
    "DuraVision® Sun / DuraVision® Silver",
  ],
  /** Colores PhotoFusion X incluidos en el precio. */
  photoFusionColors: ["Grey / Gris", "Brown / Café", "Pioneer / Verde", "Blue / Azul", "Extra Grey / Gris Oscuro", "Black / Negro", "Burgundy / Borgoña"],
  extras: [
    { label: "Suplemento i.Scription® Technology", value: 54 },
    { label: "Sport Progresivos", value: 47 },
    { label: "Sport Visión Sencilla", value: 31 },
    { label: "ZEISS Digital Shield (sin prescripción)", value: 67 },
  ],
};

/* ────────────────────────────────────────────────────────────────────────────
   Utilidades
   ──────────────────────────────────────────────────────────────────────────── */

export const materialIndices = ["1.74", "1.67", "1.6", "1.59", "1.5"];

export function priceRange(family: ZeissFamily) {
  let min: number | null = null;
  let max: number | null = null;
  for (const block of family.blocks) {
    for (const row of block.rows) {
      for (const c of family.cols) {
        const p = row.v[c];
        if (p == null) continue;
        if (min === null || p < min) min = p;
        if (max === null || p > max) max = p;
      }
    }
  }
  return { min, max };
}

export function familyRows(family: ZeissFamily, idx: string) {
  const block = family.blocks.find((b) => b.idx === idx);
  if (!block) return [];
  return block.rows
    .map((row) => ({ ...row, prices: family.cols.map((c) => row.v[c]) }))
    .filter((row) => row.prices.some((p) => p != null));
}

export function availableIndices(family: ZeissFamily) {
  return materialIndices.filter((idx) => familyRows(family, idx).length > 0);
}

export const allFamilies: ZeissFamily[] = [
  ...precisionFamilies,
  ...lightFamilies,
  ...specialtyFamilies,
];

export function usd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}
