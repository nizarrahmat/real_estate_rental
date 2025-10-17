import { ethers } from "ethers";
import { assistAbi, assistAddress } from "../contracts/holdpad_assist";
import { holdpadPresaleAbi } from "../contracts/holdpadpresale";
import { NETWORK_DATA } from "../helpers/base_config";
import { formatUnits } from "../helpers/utilities";
import { tokenAbi } from "../contracts/token";
import { dexFactoryAbi } from "../contracts/dexfactory";

export const fethcGlobalData = async (address) => {
	const chain = () => {
		return 'https://mainnet.infura.io/v3/db0649e25c094be3aeeae6ab96bc1963';
	};

	try {
		let dataToJson = {
			ethAmount : 0.0,
			hpadAmount : 0.0,
			hpadUnclaimed : 0,
			hpadEarned : 0,
			hpadTotalDividend : 0.0,
			hpadTotalDistributed : 0.0,
			hpadTotalUnclaimed : 0.0,
		};
		
		if(address !== "0x0000000000000000000000000000000000000000"){
			const chainURI = chain();
			const provider = new ethers.providers.StaticJsonRpcProvider(chainURI);
			const contract = new ethers.Contract(assistAddress, assistAbi, provider);
			const data = await contract.userView(address);
			
			dataToJson = {
				ethAmount : formatUnits(data.ethAmount,18),
				hpadAmount : formatUnits(data.hpadAmount,18),
				hpadUnclaimed : formatUnits(data.hpadUnclaimed,18),
				hpadEarned : formatUnits(data.hpadEarned,18),
				hpadTotalDividend : formatUnits(data.hpadTotalDividend,18),
				hpadTotalDistributed : formatUnits(data.hpadTotalDistributed,18),
				hpadTotalUnclaimed : formatUnits(data.hpadTotalUnclaimed,18),
			};	
		}
		
		return await dataToJson;
	} catch (error) {
		console.log(error);
	}
};
