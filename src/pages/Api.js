import React, { useEffect, useState } from "react";
import {Link} from 'react-router-dom';
import { ethers } from "ethers";
import { distributorAddress, distributorAbi } from "../contracts/holdpad_distributor";
import { fethcGlobalData } from "../hook/hook";
import {thousands_separators} from "../helpers/utilities";

import { useAccount, useSigner, useNetwork, useSwitchNetwork } from "wagmi";
let first_load = false;
function Home() {

	const address = '0xd03F9a2dB2C4E2bD555B71478a187d9FF85C3640';
	
	const [globalData, setGlobalData] = useState({
		ethAmount : 0.0,
		hpadAmount : 0.0,
		hpadUnclaimed : 0,
		hpadEarned : 0,
		hpadTotalDividend : 0.0,
		hpadTotalDistributed : 0.0,
		hpadTotalUnclaimed : 0.0,
	});
	
	const fetchData = async () => {
		try {
			if (address) {
				console.log(address);
				fethcGlobalData(address).then(
					(res) => {
						console.log(res);
						setGlobalData({
							ethAmount: res.ethAmount,
							hpadAmount: res.hpadAmount,
							hpadUnclaimed: res.hpadUnclaimed,
							hpadEarned: res.hpadEarned,
							hpadTotalDividend: res.hpadTotalDividend,
							hpadTotalDistributed: res.hpadTotalDistributed,
							hpadTotalUnclaimed: res.hpadTotalUnclaimed,
						});
					}
				);				
			}
		} catch (error) {
			console.log(error);
		}
	};
	  
	useEffect(() => {
		if (address) {
			let interval = setInterval(() => {
				fetchData();
			}, 15_000);
			return () => clearInterval(interval);
		}
	});
	
  
    return(
		''
    )
}
export default Home