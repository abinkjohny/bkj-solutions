import type { ImageRef } from "@/types/projects";

/**
 * Every photograph on the site, in one file.
 *
 * To move to BKJ's own photography, replace the `src` (and the matching `w`/`h`
 * and `blurDataURL`) here and nothing else in the codebase has to change.
 *
 * Width and height are pinned in the URL as well as declared on the object, so
 * the file that arrives is exactly the ratio the layout reserves — no CLS.
 */

const UNSPLASH = "https://images.unsplash.com";

const src = (id: string, w: number, h: number) =>
  `${UNSPLASH}/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

/* ------------------------------------------------------------------------
   Home hero
   ------------------------------------------------------------------------ */

export const heroLiving: ImageRef = {
  src: src("photo-1600210492493-0946911123ea", 2000, 1250),
  w: 2000,
  h: 1250,
  alt: "Double-height living room in a Sydney home, timber-battened ceiling and tan leather seating under full-height glazing",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAT/xAAcEAACAgIDAAAAAAAAAAAAAAABAgADBBEyYdH/xAAUAQEAAAAAAAAAAAAAAAAAAAAB/8QAFREBAQAAAAAAAAAAAAAAAAAAABH/2gAMAwEAAhEDEQA/ALa8k3Y+3UsCeJOyJZjXVrSAK0ToqPYiEL//2Q==",
};

/* ------------------------------------------------------------------------
   Services list
   ------------------------------------------------------------------------ */

export const serviceResidential: ImageRef = {
  src: src("photo-1533779283484-8ad4940aa3a8", 1200, 1500),
  w: 1200,
  h: 1500,
  alt: "Living room with dark timber panelling, a woven rug and low linen seating",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAIF/8QAIhAAAgEDAwUBAAAAAAAAAAAAAQIDAAQREyExBRREcZGS/8QAFAEBAAAAAAAAAAAAAAAAAAAAAv/EABURAQEAAAAAAAAAAAAAAAAAAAEA/9oADAMBAAIRAxEAPwCILa2KKzM7RknKBzg849UrV6UPHPw1kW97LHGqKEwN915pXeE76MP4oJMv/9k=",
};

export const serviceCommercial: ImageRef = {
  src: src("photo-1567401893414-76b7b1e5a7a5", 1200, 1500),
  w: 1200,
  h: 1500,
  alt: "Retail floor with brushed steel rails and open timber shelving",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAABAP/xAAfEAABBAICAwAAAAAAAAAAAAABAgMREgAEITFTgZH/xAAUAQEAAAAAAAAAAAAAAAAAAAAC/8QAFhEBAQEAAAAAAAAAAAAAAAAAAQAC/9oADAMBAAIRAxEAPwAWtR1oEpAI7gEg+5ykavjPxWIYZCmUqspNgZrAwamk3PJ7w6JDf//Z",
};

export const serviceRenovation: ImageRef = {
  src: src("photo-1522708323590-d24dbb6b0267", 1200, 1500),
  w: 1200,
  h: 1500,
  alt: "Older apartment living and dining with replastered walls and a single red upholstered chair",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAIF/8QAHxAAAgICAQUAAAAAAAAAAAAAAQIAEQMSMQQiM1GR/8QAFAEBAAAAAAAAAAAAAAAAAAAAAv/EABURAQEAAAAAAAAAAAAAAAAAAAAR/9oADAMBAAIRAxEAPwB5yBOm2agQtkk1LQjRe48e5nYXORgjgFa4IigErxp8gOP/2Q==",
};

export const serviceKitchens: ImageRef = {
  src: src("photo-1600489000022-c2086d79f9d4", 1200, 1500),
  w: 1200,
  h: 1500,
  alt: "Kitchen with deep green shaker cabinet fronts, timber open shelves and a stone worktop",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAABQT/xAAdEAACAgMAAwAAAAAAAAAAAAABAgADBBEhFSJT/8QAFQEBAQAAAAAAAAAAAAAAAAAAAgP/xAAXEQEAAwAAAAAAAAAAAAAAAAAAARES/9oADAMBAAIRAxEAPwCsZuO4srS2kOeKAw2Yd4S76rEbVRsWxTWmgOeogoqXQ6ZPUHT/2Q==",
};

export const serviceCivil: ImageRef = {
  src: src("photo-1497366811353-6870744d04b2", 1200, 1500),
  w: 1200,
  h: 1500,
  alt: "Structural shell with an exposed concrete soffit and newly framed steel glazing",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAED/8QAHxAAAgEEAgMAAAAAAAAAAAAAAQMCAAQhMQVREhRS/8QAFAEBAAAAAAAAAAAAAAAAAAAAAf/EABURAQEAAAAAAAAAAAAAAAAAAAAR/9oADAMBAAIRAxEAPwDN/GqVbwmtjM5MWDVHlYkSI8476qtvrgnM9Dqj+y36oNf/2Q==",
};

export const serviceTurnkey: ImageRef = {
  src: src("photo-1608303588026-884930af2559", 1200, 1500),
  w: 1200,
  h: 1500,
  alt: "Hands marking up a printed floor plan with a scale rule and a calculator",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAABQP/xAAgEAABBAEEAwAAAAAAAAAAAAABAAIDEwQREiGSMVFh/8QAFAEBAAAAAAAAAAAAAAAAAAAAAv/EABURAQEAAAAAAAAAAAAAAAAAAAEA/9oADAMBAAIRAxEAPwBI4WLDimuJoA5GjfKlWz1B3Sk76o3bAOPiNM4JJph6IISG/9k=",
};

/* ------------------------------------------------------------------------
   Surry Hills apartment — Sydney
   ------------------------------------------------------------------------ */

export const surryHillsCover: ImageRef = {
  src: src("photo-1616046229478-9901c5536a45", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Apartment living room with a fluted blackbutt credenza, brass wall lights and a round mirror",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIE/8QAHBAAAQQDAQAAAAAAAAAAAAAAAwABAhEEQVES/8QAFAEBAAAAAAAAAAAAAAAAAAAAA//EABURAQEAAAAAAAAAAAAAAAAAAAAB/9oADAMBAAIRAxEAPwCgYmR4k5Gl1t2tEhnjTBHca31ERUkf/9k=",
};

export const surryHillsShelving: ImageRef = {
  src: src("photo-1594026112284-02bb6f3352fe", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Floating oak shelf run and a wall-hung media unit against a plastered wall",
  caption: "Living · American oak veneer, matt lacquer",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIF/8QAHRABAAEDBQAAAAAAAAAAAAAAAQACAxESFCFCUf/EABQBAQAAAAAAAAAAAAAAAAAAAAP/xAAVEQEBAAAAAAAAAAAAAAAAAAABAP/aAAwDAQACEQMRAD8A0y+FQ0moTPKYJe4tdqgfMxEFZwv/2Q==",
};

export const surryHillsSofa: ImageRef = {
  src: src("photo-1616047006789-b7af5afb8c20", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Tan leather sofa on a hand-knotted wool rug beside a black steel side table",
  caption: "Living · aniline leather, hand-knotted wool",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAL/xAAdEAACAgMAAwAAAAAAAAAAAAABAgAEAxEhEiKR/8QAFQEBAQAAAAAAAAAAAAAAAAAAAgP/xAAVEQEBAAAAAAAAAAAAAAAAAAAAEf/aAAwDAQACEQMRAD8AunYxu6pkLBgegjvyVbWybBOLxCa56biJKnH/2Q==",
};

export const surryHillsBedroom: ImageRef = {
  src: src("photo-1616486029423-aaa4789e8c9a", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Bedroom with a low solid blackbutt bed frame, linen bedding and a cane side table",
  caption: "Master bedroom · solid blackbutt, natural cane",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAgQF/8QAHxAAAgEDBQEAAAAAAAAAAAAAAQIAAxIxBBETQVFS/8QAFAEBAAAAAAAAAAAAAAAAAAAAAv/EABURAQEAAAAAAAAAAAAAAAAAAAAR/9oADAMBAAIRAxEAPwDWDXAlWJGQfYL28Mj1jvT2Sm7Kp6BxBzVfswFH/9k=",
};

export const surryHillsKitchen: ImageRef = {
  src: src("photo-1600585152220-90363fe7e115", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Kitchen island in white composite stone with four turned timber stools",
  caption: "Kitchen · composite stone, oiled American oak",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAMF/8QAHhAAAgEDBQAAAAAAAAAAAAAAAQIAAwUREhMhMUH/xAAUAQEAAAAAAAAAAAAAAAAAAAAC/8QAFhEBAQEAAAAAAAAAAAAAAAAAABEB/9oADAMBAAIRAxEAPwDUFdQgLODq57xiQa6rRYptF8egmIgunH//2Q==",
};

export const surryHillsTextile: ImageRef = {
  src: src("photo-1616627561950-9f746e330187", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Close view of a terracotta linen cushion and a striped cotton throw against a timber headboard",
  caption: "Bedroom · terracotta linen, cotton weave",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAABAX/xAAiEAACAQMCBwAAAAAAAAAAAAABAgMABBIRIQUTFUFRY5H/xAAUAQEAAAAAAAAAAAAAAAAAAAAC/8QAFREBAQAAAAAAAAAAAAAAAAAAAAH/2gAMAwEAAhEDEQA/AGtxW2e2nnVZMYjpuAMqndc9I+0W+nfltGNAh3IA71LzbzQKv//Z",
};

export const surryHillsBathroom: ImageRef = {
  src: src("photo-1600566752355-35792bedcfea", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Bathroom with a freestanding tub, honed dark stone tiling and a matt black mixer",
  caption: "Bathroom · honed stone tile, matt black brass",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAgMEBf/EACIQAQABAwIHAQAAAAAAAAAAAAEDAAIEERIFFCFBUVORk//EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwAo5YsfFLZRjA12qa0rmOD+o/QqTHluyMK9lC5ADp2rL2Hl+0H/2Q==",
};

/* ------------------------------------------------------------------------
   Bowral house — Southern Highlands
   ------------------------------------------------------------------------ */

export const bowralCover: ImageRef = {
  src: src("photo-1600607687939-ce8a6c25118c", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "House living room with a vertical timber slat wall, pale upholstery and sliding glazing to the garden",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAQF/8QAHRAAAQQCAwAAAAAAAAAAAAAAAQACAxEEIRITcf/EABUBAQEAAAAAAAAAAAAAAAAAAAEC/8QAFREBAQAAAAAAAAAAAAAAAAAAAAH/2gAMAwEAAhEDEQA/AL25bsUdUxBdxsgDaz5JC+V5kZLd68REVUf/2Q==",
};

export const bowralLiving: ImageRef = {
  src: src("photo-1600566753086-00f18fb6b3ea", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Double-height living room with white oak stair treads and pale linen sofas",
  caption: "Living · white oak treads, linen upholstery",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAEE/8QAHRAAAgICAwEAAAAAAAAAAAAAAQMAAhGBEhMhMf/EABUBAQEAAAAAAAAAAAAAAAAAAAAB/8QAFREBAQAAAAAAAAAAAAAAAAAAAAH/2gAMAwEAAhEDEQA/ANtX9diCBavuAB83IGhg5FDdYiIiv//Z",
};

export const bowralDining: ImageRef = {
  src: src("photo-1600607687920-4e2a09cf159d", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Dining room with a black oval table, board-formed concrete wall and a spotted gum screen",
  caption: "Dining · board-formed concrete, spotted gum",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIE/8QAHRABAAICAgMAAAAAAAAAAAAAAQACAwQREiFRkf/EABQBAQAAAAAAAAAAAAAAAAAAAAH/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwC9XdyC9W118VFD7NjXc5eb4z0XxqxEC//Z",
};

export const bowralMaster: ImageRef = {
  src: src("photo-1616594039964-ae9021a400a0", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Bedroom with a charcoal lime-plaster wall, brass pendants and a channel-tufted bed",
  caption: "Master bedroom · lime plaster, antique brass",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAwEF/8QAIRAAAgIBAgcAAAAAAAAAAAAAAQIDEQAEIQUUUVJxkZP/xAAUAQEAAAAAAAAAAAAAAAAAAAAB/8QAFREBAQAAAAAAAAAAAAAAAAAAAAH/2gAMAwEAAhEDEQA/AGjfWiFDCyu42ktRQ8ZeZ13RvjgcJiVtMHsgk70c0LHavrA1/9k=",
};

export const bowralVeranda: ImageRef = {
  src: src("photo-1604014237800-1c9102c219da", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Open living and dining opening to a covered veranda through full-height sliders",
  caption: "Veranda · hardwood decking, powder-coated aluminium",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAQF/8QAHBAAAgICAwAAAAAAAAAAAAAAAQIAAwQREiFy/8QAFAEBAAAAAAAAAAAAAAAAAAAAA//EABYRAQEBAAAAAAAAAAAAAAAAAAEAAv/aAAwDAQACEQMRAD8AquOSocO1bHj1oAsJnNZksdtfZvwBEQzTIhf/2Q==",
};

export const bowralGuest: ImageRef = {
  src: src("photo-1600566753051-f0b89df2dd90", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Guest bedroom with a glass block partition, warm blackbutt panelling and layered bedding",
  caption: "Guest bedroom · glass block, blackbutt",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABQME/8QAIhAAAgECBQUAAAAAAAAAAAAAAQIDABEEExQhUSJScZGh/8QAFAEBAAAAAAAAAAAAAAAAAAAAAv/EABcRAAMBAAAAAAAAAAAAAAAAAAABIRL/2gAMAwEAAhEDEQA/ANYOHeRY2DbrcML8mq6WDuf3RSSsJYxe/UBv5pvKTj7QS1ROH//Z",
};

export const bowralFamily: ImageRef = {
  src: src("photo-1618221195710-dd6b41faaea6", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Family room with a long grey sofa, a green landscape canvas and terracotta leather poufs",
  caption: "Family room · wool bouclé, terracotta leather",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIE/8QAHhAAAQQCAwEAAAAAAAAAAAAAAQADBBECEhMiMUH/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AIjxdMcS9yCxfUWFodgt7DUHz6ERTJ//2Q==",
};

/* ------------------------------------------------------------------------
   Chatswood dental clinic — Sydney
   ------------------------------------------------------------------------ */

export const chatswoodCover: ImageRef = {
  src: src("photo-1629909613654-28e377c37b09", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Dental surgery with a treatment chair, wall-hung cabinetry and a skylight above",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAQF/8QAGhAAAwEBAQEAAAAAAAAAAAAAAQIDABEhQf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAVEQEBAAAAAAAAAAAAAAAAAAABAP/aAAwDAQACEQMRAD8A0keKRmCAGPjcPp01mi9C3Kp35mYsL//Z",
};

export const chatswoodReception: ImageRef = {
  src: src("photo-1519494026892-80bbd2d6fd0d", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Clinic reception with a curved counter, glazed blue tile facing and a directory board",
  caption: "Reception · curved solid surface, glazed tile",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIF/8QAHRAAAgIBBQAAAAAAAAAAAAAAAQIAAxEFEhQxQf/EABQBAQAAAAAAAAAAAAAAAAAAAAH/xAAVEQEBAAAAAAAAAAAAAAAAAAAAEf/aAAwDAQACEQMRAD8A0NPv5NSNYCmV3YA6lWVZckWsB4IiIr//2Q==",
};

export const chatswoodProcedure: ImageRef = {
  src: src("photo-1516549655169-df83a0774514", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Procedure room with twin operating lights, stainless trolleys and a wipe-clean ceiling",
  caption: "Procedure room · antibacterial vinyl, stainless steel",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAID/8QAHhAAAgIBBQEAAAAAAAAAAAAAAQIAAxEEEiExUcH/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/ANhqbKKTiwhR0AfkhnaxtzvyfcxEkb//2Q==",
};

export const chatswoodCorridor: ImageRef = {
  src: src("photo-1497366216548-37526070297c", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Clinic corridor with recessed storage bays and a continuous seamless floor",
  caption: "Corridor · seamless resin floor, laminate joinery",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAEF/8QAHxAAAQMDBQAAAAAAAAAAAAAAAQACAwQREhQhMVOR/8QAFAEBAAAAAAAAAAAAAAAAAAAAAf/EABURAQEAAAAAAAAAAAAAAAAAAAAR/9oADAMBAAIRAxEAPwA1JPLKyQyOBsLtKFrqztZ4tVu3CuRRTH//2Q==",
};

export const chatswoodWashroom: ImageRef = {
  src: src("photo-1552321554-5fefe8c9ef14", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Patient washroom with a wall-hung basin, white tiling and a timber-framed mirror",
  caption: "Washroom · ceramic tile, powder-coated steel",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABQEE/8QAIhAAAQIEBwEAAAAAAAAAAAAAAQACBBETIQMFEhRCVJLR/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AFKgIeA6/EhYtjEd/H8t+KZe0CIpX0AEyml0H//Z",
};

export const chatswoodRecovery: ImageRef = {
  src: src("photo-1595526114035-0d45ed16cfbf", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Recovery room with a low bed, a soft grey upholstered headboard and a window seat",
  caption: "Recovery · upholstered panel, engineered oak",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIF/8QAHRAAAgIBBQAAAAAAAAAAAAAAAAIBAwQREiExkf/EABUBAQEAAAAAAAAAAAAAAAAAAAAB/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8A01y6nadG4jsh85FaY22eAFH/2Q==",
};

export const chatswoodLounge: ImageRef = {
  src: src("photo-1616137466211-f939a420be84", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Patient lounge with pale sofas, plantation shutters and a low honed marble table",
  caption: "Lounge · plantation shutters, honed marble",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIF/8QAHBAAAgICAwAAAAAAAAAAAAAAAQIAAwQRBSFB/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAH/xAAVEQEBAAAAAAAAAAAAAAAAAAAAAf/aAAwDAQACEQMRAD8A08PMD46lVYKTpd9GTfySVWlTcAR4TESFf//Z",
};

/* ------------------------------------------------------------------------
   King Street café — Newtown
   ------------------------------------------------------------------------ */

export const newtownCover: ImageRef = {
  src: src("photo-1521017432531-fbd92d768814", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Café with a dark green bar front, brass shelving and long communal timber tables",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAEE/8QAHhAAAgEDBQAAAAAAAAAAAAAAAQMAAgQREiEiQYH/xAAVAQEBAAAAAAAAAAAAAAAAAAABAv/EABYRAQEBAAAAAAAAAAAAAAAAAAEAEf/aAAwDAQACEQMRAD8Al0igLLgukUAZ0sGw8mI2BZyDVAHrMRJWcL//2Q==",
};

export const newtownCounter: ImageRef = {
  src: src("photo-1554118811-1e0d58224f24", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Café counter under a chalkboard menu with bentwood chairs and potted plants",
  caption: "Counter · chalk-finish paint, bentwood",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAP/xAAcEAACAgIDAAAAAAAAAAAAAAABAgARAxMhQWH/xAAVAQEBAAAAAAAAAAAAAAAAAAABAv/EABURAQEAAAAAAAAAAAAAAAAAAAAB/9oADAMBAAIRAxEAPwCb7mxEO9X0RzJMucGt4HkRJpj/2Q==",
};

export const newtownTerrace: ImageRef = {
  src: src("photo-1559925393-8be0ec4767c8", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Covered terrace seating with timber tables against a rendered façade",
  caption: "Terrace · rendered masonry, hardwood tables",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAME/8QAHhAAAgICAgMAAAAAAAAAAAAAAQIAAwQRMUFRYZH/xAAUAQEAAAAAAAAAAAAAAAAAAAAD/8QAFREBAQAAAAAAAAAAAAAAAAAAAAH/2gAMAwEAAhEDEQA/AMuBk1hbEpCVt4B2dD3qVycW229nKFgeCD19iIdK/9k=",
};

export const newtownBanquette: ImageRef = {
  src: src("photo-1615873968403-89e068629265", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Banquette seating against a deep teal wall hung with framed prints",
  caption: "Banquette · deep teal chalk paint, tan leather",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAT/xAAdEAACAgMAAwAAAAAAAAAAAAABAwACERIhFDFh/8QAFQEBAQAAAAAAAAAAAAAAAAAAAQL/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCl9XeS3NmaCwIxYgEfJGlrgL7Xdnb1k84IiSX/2Q==",
};

export const newtownCorner: ImageRef = {
  src: src("photo-1586023492125-27b2c045efd7", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Corner seat with a mustard armchair, brass floor lamp and a dark panelled wall",
  caption: "Corner seat · dark oak panel, brass",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABQQG/8QAHhABAAICAQUAAAAAAAAAAAAAAQIRAAMhBAUTUpH/xAAUAQEAAAAAAAAAAAAAAAAAAAAC/8QAFhEAAwAAAAAAAAAAAAAAAAAAAAEC/9oADAMBAAIRAxEAPwC7ot8J64EEaAS6TEvLq9o/czPbmpQThY804neBUNyf/9k=",
};

export const newtownLounge: ImageRef = {
  src: src("photo-1583847268964-b28dc8f51f92", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Lounge seating with a bouclé sofa, a ribbed timber side table and an arched window",
  caption: "Lounge · ribbed mango wood, bouclé",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAQF/8QAHRAAAgICAwEAAAAAAAAAAAAAAQIAEQMSBAUTUf/EABUBAQEAAAAAAAAAAAAAAAAAAAAB/8QAFREBAQAAAAAAAAAAAAAAAAAAAQD/2gAMAwEAAhEDEQA/ANPBmVXcMUvY3ZqjJuV2HlmKqEI+7iIkIl//2Q==",
};

export const newtownRugs: ImageRef = {
  src: src("photo-1594040226829-7f251ab46d80", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Stacked flat-woven rugs in madder and indigo on a polished concrete floor",
  caption: "Floor · flat-woven cotton, polished concrete",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAQME/8QAIRAAAgIBAgcAAAAAAAAAAAAAAQIAAxEEEhQxUlVxkZL/xAAUAQEAAAAAAAAAAAAAAAAAAAAC/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AGzYyagnDEYVWHIR3V9vPuaDSlmUZRtII8SfA1dVn2YSf/9k=",
};

/* ------------------------------------------------------------------------
   Paddington terrace — Sydney
   ------------------------------------------------------------------------ */

export const paddingtonCover: ImageRef = {
  src: src("photo-1600210492486-724fe5c67fb0", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Restored living room with a picture wall, leather armchairs and tall shuttered windows",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAME/8QAHBAAAwEAAgMAAAAAAAAAAAAAAQIDAAQFEjFx/8QAFAEBAAAAAAAAAAAAAAAAAAAAA//EABYRAQEBAAAAAAAAAAAAAAAAAAABEf/aAAwDAQACEQMRAD8A0zW9YPVWLeyCAARrr27zXxfjOG+HMx6SR//Z",
};

export const paddingtonFormal: ImageRef = {
  src: src("photo-1598928506311-c55ded91a20c", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Formal living room with a coffered ceiling, a stone fireplace and built-in shelving",
  caption: "Formal living · lime-washed coffers, Sydney sandstone",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAP/xAAcEAEAAgIDAQAAAAAAAAAAAAABAAIDQRESITL/xAAUAQEAAAAAAAAAAAAAAAAAAAAB/8QAFREBAQAAAAAAAAAAAAAAAAAAAAH/2gAMAwEAAhEDEQA/ALGcsiZK1HSey9cgnwvG+sRA1//Z",
};

export const paddingtonParquet: ImageRef = {
  src: src("photo-1493809842364-78817add7ffb", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Living room over restored hardwood herringbone parquet with a navy sofa and cane chairs",
  caption: "Living · restored tallowwood parquet, cane",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIF/8QAHRAAAgICAwEAAAAAAAAAAAAAAQIAAwQRFDGBkf/EABUBAQEAAAAAAAAAAAAAAAAAAAAB/8QAGBEAAgMAAAAAAAAAAAAAAAAAAAERIkH/2gAMAwEAAhEDEQA/ANHmcrANq0siA6DEg717Id8mwhsUUtWR3s9/IiSLNDD/2Q==",
};

export const paddingtonEntry: ImageRef = {
  src: src("photo-1618219908412-a29a1bb7b86e", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Entry with a cane-fronted credenza, a round rattan mirror and a black metal chair",
  caption: "Entry · cane, wrought iron",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAwQF/8QAHhAAAgICAgMAAAAAAAAAAAAAAQIAEQQSFSExYpH/xAAUAQEAAAAAAAAAAAAAAAAAAAAC/8QAFhEBAQEAAAAAAAAAAAAAAAAAAAER/9oADAMBAAIRAxEAPwAFxMcK5sgp1qCbmjxeL7fYKalaKIQfNrLKg0q//9k=",
};

export const paddingtonBedroom: ImageRef = {
  src: src("photo-1583845112203-29329902332e", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Bedroom with a rattan folding screen, a timber bench and layered natural bedding",
  caption: "Bedroom · rattan screen, washed linen",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAMF/8QAIBABAAIBAgcAAAAAAAAAAAAAAQIDAAQxERIUIVFUkv/EABQBAQAAAAAAAAAAAAAAAAAAAAL/xAAVEQEBAAAAAAAAAAAAAAAAAAARAP/aAAwDAQACEQMRAD8ATXZCFc5XRKw7Cu+F62frR+8prAu4MwU2zP5TxhSQ3//Z",
};

export const paddingtonStudy: ImageRef = {
  src: src("photo-1513161455079-7dc1de15ef3e", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Lime-washed brick wall with framed botanical prints and dried grasses in a stoneware jug",
  caption: "Study · lime-washed brick, stoneware",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIF/8QAHBAAAgICAwAAAAAAAAAAAAAAAQIAAwQRITFB/8QAFAEBAAAAAAAAAAAAAAAAAAAAAf/EABcRAAMBAAAAAAAAAAAAAAAAAAABIUH/2gAMAwEAAhEDEQA/ANjLaoVsBYqv4d8yq3V0BVgw63uIhoNw/9k=",
};

export const paddingtonSitting: ImageRef = {
  src: src("photo-1505691938895-1758d7feb511", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Sitting room with a slipcovered linen sofa, blue glazed ceramics and tall sash windows",
  caption: "Sitting room · slipcovered linen, glazed ceramic",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAMF/8QAGxABAAIDAQEAAAAAAAAAAAAAAQACAwQREiH/xAAVAQEBAAAAAAAAAAAAAAAAAAAAAf/EABURAQEAAAAAAAAAAAAAAAAAAAAB/9oADAMBAAIRAxEAPwDSdnBa9bY8YicUDjKmfW8VOFUPokRER//Z",
};

export const paddingtonBefore: ImageRef = {
  src: src("photo-1513694203232-719a280e022f", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "The sitting room before work, with bare plaster walls, a dark sofa and no fitted joinery",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAMF/8QAHBAAAgMAAwEAAAAAAAAAAAAAAQMAAhEEFEKB/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABURAQEAAAAAAAAAAAAAAAAAAAAB/9oADAMBAAIRAxEAPwDR7q1PKjUg+cGg/Ze/IXU5YjYiIP/Z",
};

export const paddingtonAfter: ImageRef = {
  src: src("photo-1502672260266-1c1ef2d93688", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "The same sitting room after work, with fitted shelving, layered planting and a restored floor",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAME/8QAHBAAAgIDAQEAAAAAAAAAAAAAAQIAAwQRMRNR/8QAFQEBAQAAAAAAAAAAAAAAAAAAAgP/xAAWEQEBAQAAAAAAAAAAAAAAAAAAARH/2gAMAwEAAhEDEQA/AN+NmBces46+wbbHg0fnZGu8XPa7WvWS52hfnIiStPH/2Q==",
};

/* ------------------------------------------------------------------------
   Pyrmont office floor — Sydney
   ------------------------------------------------------------------------ */

export const pyrmontCover: ImageRef = {
  src: src("photo-1531973576160-7125cd663d86", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Open-plan office floor with linear lighting, bench desks and a central meeting table",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAID/8QAHBAAAQUAAwAAAAAAAAAAAAAAAQACAwQRE0GS/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AM3R1JIjkgaHDMIGlTxVj27yERB//9k=",
};

export const pyrmontMeeting: ImageRef = {
  src: src("photo-1571624436279-b272aff752b5", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Meeting room with an oval timber table and tan leather task chairs",
  caption: "Meeting room · oak veneer, aniline leather",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAEC/8QAGxAAAQUBAQAAAAAAAAAAAAAAAQACAwQREjH/xAAVAQEBAAAAAAAAAAAAAAAAAAABAv/EABgRAAIDAAAAAAAAAAAAAAAAAAARARIh/9oADAMBAAIRAxEAPwCG9XcziTouJJGt8WHWoZDpjDcGBEQ9LrCP/9k=",
};

export const pyrmontBreakout: ImageRef = {
  src: src("photo-1503174971373-b1f69850bded", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Breakout lounge with low armchairs facing a fully glazed elevation",
  caption: "Breakout · powder-coated steel, wool felt",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAID/8QAHBAAAQQDAQAAAAAAAAAAAAAAAQADERICBCEU/8QAFQEBAQAAAAAAAAAAAAAAAAAAAQL/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwDQbwwaNmsjTnBMyq9NeENoigv/2Q==",
};

export const pyrmontFocus: ImageRef = {
  src: src("photo-1596079890744-c1a0462d0975", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Focus room with a single desk, a leather task chair and a wall clock",
  caption: "Focus room · acoustic plaster, leather",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAgMEBf/EAB4QAAIBAwUAAAAAAAAAAAAAAAABAgMRUhITIUGR/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAH/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwDfnNRTdnYDep5IVU75J9KxXhB//9k=",
};

export const pyrmontFloor: ImageRef = {
  src: src("photo-1604328698692-f76ea9498e76", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Work floor with engineered oak flooring, green upholstered booths and planting",
  caption: "Work floor · engineered oak, wool upholstery",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAME/8QAHRAAAQQDAQEAAAAAAAAAAAAAAQACAxEEEjEhgf/EABUBAQEAAAAAAAAAAAAAAAAAAAID/8QAGBEAAwEBAAAAAAAAAAAAAAAAAAERAjH/2gAMAwEAAhEDEQA/ANsc7sh51iOt9caJU8rIdFO5hYRXPCb+oimtN9HIf//Z",
};

export const pyrmontPartitions: ImageRef = {
  src: src("photo-1497366754035-f200968a6e72", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Corridor lined with black steel-framed glazed partitions",
  caption: "Partitions · steel frame, laminated glass",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAABAH/xAAhEAABAwEJAAAAAAAAAAAAAAABAAIDEQQSEyExQlGBof/EABQBAQAAAAAAAAAAAAAAAAAAAAH/xAAVEQEBAAAAAAAAAAAAAAAAAAAAEf/aAAwDAQACEQMRAD8ANZruNMXSOeAaAk6ptI+fUbc4nM1V6RTH/9k=",
};

export const pyrmontClientLounge: ImageRef = {
  src: src("photo-1524758631624-e2822e304c36", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Client lounge with pale blue tub chairs, a timber shelf run and an arc lamp",
  caption: "Client lounge · birch ply, powder-coated steel",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAeEAACAQMFAAAAAAAAAAAAAAABAgADETEEBRITIf/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCmnahXxghwLYMPuWlptwqtZxkWiIH/2Q==",
};

/* ------------------------------------------------------------------------
   Parramatta Road showroom — Leichhardt
   ------------------------------------------------------------------------ */

export const parramattaCover: ImageRef = {
  src: src("photo-1441986300917-64674bd600d8", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Showroom floor with navy-backed display bays, timber shelving and brass rails",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIE/8QAHhABAAIBBAMAAAAAAAAAAAAAAQACAxESExQxUYH/xAAUAQEAAAAAAAAAAAAAAAAAAAAC/8QAFREBAQAAAAAAAAAAAAAAAAAAAAH/2gAMAwEAAhEDEQA/AMHYwBsHHjTwFQ1+shtRVtxL7KRENJ//2Q==",
};

export const parramattaVignette: ImageRef = {
  src: src("photo-1556228453-efd6c1ff04f6", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Display vignette with a woven wall hanging, a tan leather sofa and layered rugs",
  caption: "Vignette 01 · handwoven jute, tan leather",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAQF/8QAGxABAAIDAQEAAAAAAAAAAAAAAQACBBEhEwP/xAAVAQEBAAAAAAAAAAAAAAAAAAABAv/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/ANO2fRqHnfb3YbCQ/bMv6LugPQadIiC3/9k=",
};

export const parramattaNiche: ImageRef = {
  src: src("photo-1595428774223-ef52624120d2", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Display niche in blush pigmented plaster with a slim ash shelving tower",
  caption: "Niche · pigmented plaster, ash veneer",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAAD/8QAHRAAAgEEAwAAAAAAAAAAAAAAAQIAAwQRIRITUf/EABUBAQEAAAAAAAAAAAAAAAAAAAID/8QAFREBAQAAAAAAAAAAAAAAAAAAABH/2gAMAwEAAhEDEQA/AHqxa7XZxuNzJbOjzDgMDn2a9SwRSv/Z",
};

export const parramattaRoomSet: ImageRef = {
  src: src("photo-1616486338812-3dadae4b4ace", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Room set with a deep sectional sofa, a gallery wall and a pale wool rug",
  caption: "Room set 02 · wool bouclé, brushed brass",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAME/8QAHRAAAgIBBQAAAAAAAAAAAAAAAQIABBIDEzFh8P/EABUBAQEAAAAAAAAAAAAAAAAAAAEC/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8A21bW2M2Ukc+Es9zJiQuoOsTESS//2Q==",
};

export const parramattaRoomSetTwo: ImageRef = {
  src: src("photo-1631679706909-1844bbd07221", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Room set with curved bouclé seating, a honed marble side table and a sheepskin rug",
  caption: "Room set 03 · bouclé, honed marble",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAMF/8QAGxAAAgIDAQAAAAAAAAAAAAAAAREAAgMSITH/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/ANjIbC2rQQZEnXMmwR3nPYiTN//Z",
};

export const parramattaDisplayRun: ImageRef = {
  src: src("photo-1554995207-c18c203602cb", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Long display run with a terracotta three-seater and open timber shelving behind",
  caption: "Display run · terracotta linen, oiled ash",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAME/8QAHBAAAgMBAAMAAAAAAAAAAAAAAQIAAxEEMWHR/8QAFAEBAAAAAAAAAAAAAAAAAAAAAf/EABURAQEAAAAAAAAAAAAAAAAAAAAB/9oADAMBAAIRAxEAPwDe3RW9LJWXLFcBXyN9yi9iVIqNVYSozdH2IgbH/9k=",
};

export const parramattaCornerSet: ImageRef = {
  src: src("photo-1615529182904-14819c35db37", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Corner set with rattan pendants, a grey sofa and a woven jute ottoman",
  caption: "Corner set · rattan, jute weave",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABQEE/8QAIhAAAQMEAAcAAAAAAAAAAAAAAQACAxIUISIRUVJTkqHR/8QAFQEBAQAAAAAAAAAAAAAAAAAAAgP/xAAVEQEBAAAAAAAAAAAAAAAAAAAAEf/aAAwDAQACEQMRAD8AtnpSx+Rjmsts7ux+SdlhjDJCAdjxOSj6GdHs/VM4/9k=",
};

/* ------------------------------------------------------------------------
   Marrickville two-bedroom — Sydney
   ------------------------------------------------------------------------ */

export const marrickvilleCover: ImageRef = {
  src: src("photo-1567767292278-a4f21aa2d36e", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Compact living room with a slim grey sofa, a glass coffee table and a full-height window",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAX/xAAdEAACAgEFAAAAAAAAAAAAAAABAgADIQQREmGB/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AKyajnaxBJU4XGB7Flrh9gxHURA//9k=",
};

export const marrickvilleBedroom: ImageRef = {
  src: src("photo-1522771739844-6a9f6d5f14af", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Bedroom with a wall-mounted bedside shelf, a brass reading light and a patterned throw",
  caption: "Bedroom 01 · wall-hung oak, brass",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAME/8QAHBAAAgIDAQEAAAAAAAAAAAAAAQIABAMRIRJh/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAH/xAAVEQEBAAAAAAAAAAAAAAAAAAAAAf/aAAwDAQACEQMRAD8AtUYjG7ZPJVRs6PZqqWEWqgBAHeb+mIhY/9k=",
};

export const marrickvilleKitchen: ImageRef = {
  src: src("photo-1484154218962-a197022b5858", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Galley kitchen with white handleless fronts, black pendants and a breakfast bar",
  caption: "Kitchen · handleless laminate, quartz",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAT/xAAdEAACAgIDAQAAAAAAAAAAAAABAgARAwQFEiFB/8QAFAEBAAAAAAAAAAAAAAAAAAAAAP/EABURAQEAAAAAAAAAAAAAAAAAAAAB/9oADAMBAAIRAxEAPwC8chWRcQZKB6mwbHgMpTf1gi3kWyPkREH/2Q==",
};

export const marrickvilleDining: ImageRef = {
  src: src("photo-1560185007-cde436f6a4d0", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Dining corner with a round table, four chairs and pendant lights against a bay window",
  caption: "Dining · American oak, opal glass",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAABAEC/8QAIBAAAQMCBwAAAAAAAAAAAAAAAQACAwQREhQhMVFhkf/EABQBAQAAAAAAAAAAAAAAAAAAAAP/xAAVEQEBAAAAAAAAAAAAAAAAAAABAP/aAAwDAQACEQMRAD8AY6eNmISSgW2BKmYZ2jTNBqG3A8W9OAiWQL//2Q==",
};

export const marrickvilleLiving: ImageRef = {
  src: src("photo-1600121848594-d8644e57abab", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Living room with a wall-hung media unit, a grey sofa and a pale rug",
  caption: "Living · wall-hung joinery, matt laminate",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAT/xAAeEAACAgEFAQAAAAAAAAAAAAABAgADEgQRFDJRYf/EABUBAQEAAAAAAAAAAAAAAAAAAAAB/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8At5L2lGqRij+EDeSC/UWM/YYnEgH5ESj/2Q==",
};

export const marrickvilleBedroomTwo: ImageRef = {
  src: src("photo-1560185893-a55cbc8c57e8", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "Second bedroom with a low bed, a patterned rug and a timber floor",
  caption: "Bedroom 02 · engineered timber, cotton flatweave",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAME/8QAHhAAAQQBBQAAAAAAAAAAAAAAAQACAxEEISMxUXH/xAAUAQEAAAAAAAAAAAAAAAAAAAAC/8QAFhEBAQEAAAAAAAAAAAAAAAAAAAEC/9oADAMBAAIRAxEAPwDQya4i9jxGDwTqQPKUzlm9tmQ8dg0iI6OR/9k=",
};

export const marrickvilleSink: ImageRef = {
  src: src("photo-1565538810643-b5bdb714032a", 1200, 1600),
  w: 1200,
  h: 1600,
  alt: "Kitchen sink run with a brushed brass mixer, a marble splashback and herbs on the sill",
  caption: "Kitchen · brushed brass, marble",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAMAAkDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAABQT/xAAhEAACAQMDBQAAAAAAAAAAAAABAgADBBESEyEFU2GRwf/EABQBAQAAAAAAAAAAAAAAAAAAAAH/xAAVEQEBAAAAAAAAAAAAAAAAAAAAEf/aAAwDAQACEQMRAD8Ao6c1yuNxapA5II+RjV4gt7e13uhS1lUycheMwjdqdx/cKY//2Q==",
};

export const marrickvilleBefore: ImageRef = {
  src: src("photo-1519710164239-da123dc03ef4", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "The flat's living room before work, with bare walls, an unfinished floor and no storage",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAMF/8QAGxAAAQUBAQAAAAAAAAAAAAAAAgABAxEhBEH/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8A2Xwyu9pTLsigJwloSbxEQf/Z",
};

export const marrickvilleAfter: ImageRef = {
  src: src("photo-1550581190-9c1c48d21d6c", 1600, 1067),
  w: 1600,
  h: 1067,
  alt: "The same living room after work, with fitted storage, new flooring and a corner sofa",
  blurDataURL: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABcQERQRDhcUEhQaGBcbIjklIh8fIkYyNSk5UkhXVVFIUE5bZoNvW2F8Yk5QcptzfIeLkpSSWG2grJ+OqoOPko3/2wBDARgaGiIeIkMlJUONXlBejY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY3/wAARCAAIAAwDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAIF/8QAHBAAAgIDAQEAAAAAAAAAAAAAAQIDEQAEEhPR/8QAFAEBAAAAAAAAAAAAAAAAAAAAAf/EABQRAQAAAAAAAAAAAAAAAAAAAAD/2gAMAwEAAhEDEQA/AKSLZad38AoDdKAbLVVZp6x2pIu5dZkck2LH3GMC/9k=",
};
