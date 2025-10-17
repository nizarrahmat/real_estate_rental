import axios, { AxiosInstance } from 'axios'

var baseURL = 'https://api.holdpad.finance/v1/';

const api: AxiosInstance = axios.create({
  baseURL: baseURL,
  timeout: 30000, // 30 secs
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json'
  }
})


export async function apiGetLaunhpadData(
	launchpadAddress : string
	, chain : string
) {
	if (chain === undefined) {
		chain = '';
	}
	
	const response = await api.get(
		`/getLaunhpadData?launchpad_address=${launchpadAddress}&chain=${chain}`
	)
	
	return response
}

export async function apiGetLaunhpadList(
	lastLaunchpadIdLoad : number
	, statusId : number
): Promise<[]> {
	if (typeof statusId === 'undefined') {
		statusId = 0;
	}
	
	const response = await api.get(
		`/getLaunhpadList?lastLaunchpadIdLoad=${lastLaunchpadIdLoad}&statusId=${statusId}`
	)
	
	return response
}

export async function apiUpdateLaunchpad(transactionData) {
	const url = baseURL + 'updateLaunchpad';
	let data = new FormData();
	data.append('transactionData', JSON.stringify(transactionData));
	
    return axios
	.post(url, data, {
		maxBodyLength: 'Infinity', //this is needed to prevent axios from erroring out with large files
		headers: {
			'Content-Type': `multipart/form-data; boundary=${data._boundary}`
		}
	})
	.then(function (response) {
		if(response.data.valid){
			return {
				success: true
			};
		} else {
			return {
				success: false,
				message: response.data.message,
			}
		}
	})
	.catch(function (error) {
		return {
			success: false,
			message: error.message,
		}
	   
	});
}