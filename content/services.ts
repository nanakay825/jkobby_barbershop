export type Service = {
  id: string;
  audience: string;
  title: string;
  price: string;
  features: string[];
  isHomeService?: boolean;
};

export const services: Service[] = [
  { 
    id: "adults", 
    audience: "Adults",
    title: "Premium Cut", 
    price: "50 GHC", 
    features: ["Classic cut", "Fades & Shape ups", "Groomed beard"] 
  },
  { 
    id: "young-people", 
    audience: "Young People",
    title: "Fresh Fade", 
    price: "40 GHC", 
    features: ["Classic cuts", "Sharp fades", "Crisp line ups"] 
  },
  { 
    id: "children", 
    audience: "Children",
    title: "Kids Cut", 
    price: "30 GHC", 
    features: ["Patient & friendly", "Cool fades", "Clean lineups"] 
  },
  { 
    id: "home-service", 
    audience: "Home Service",
    title: "At Your Doorstep", 
    price: "Call for Price", 
    features: ["We come to you", "Same premium quality", "By appointment only"],
    isHomeService: true
  },
];