export const formatPrice = (value) => {
	if (value === null || value === undefined) return '';
	return new Intl.NumberFormat('fa-IR').format(value) + ' تومان';
};

export const toPersianDigits = (input) => {
	const persian = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
	return String(input).replace(/\d/g, (d) => persian[d]);
};
