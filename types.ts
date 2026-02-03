export interface NFT {
  id: string;
  name: string;
  image: string;
  price: string;
  supply: {
    minted: number;
    total: number;
  };
  status: 'live' | 'sold_out' | 'paused';
}

export interface CollectionInfo {
  name: string;
  creator: string;
  description: string;
  contractAddress: string;
  chain: string;
}

export interface Dao {
  id: string;
  name: string;
  daoName: string;
  imageUrl: string;
  highestBid: string;
  endsIn: string;
  network: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}