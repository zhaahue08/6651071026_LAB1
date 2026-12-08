/* Thông tin chi tiết, theo đúng thứ tự sản phẩm trong RAW.
   Cấu trúc: độ cồn % (để trống nếu chưa xác minh) | độ đậm 1-3 | kiểu bia | cảm nhận | món hợp */
const INFO = `5|2|Lager|Vị cân bằng, đắng vừa, hậu gọn|b
4|1|Lager|Êm và ít đắng hơn bản xanh|a
0|1|Lager không cồn|Giữ hương mạch nha, hợp khi không muốn nạp cồn|e
5|2|Lager|Đậm vừa, quen vị, sảng khoái|b
4.6|1|Lager|Nhẹ, mát, dễ uống|a
4.2|1|Lager|Nhẹ, đơn giản, phổ biến ở miền Trung|a
4.6|2|Lager|Đậm hơn Larue thường một chút|c
4.3|1|Lager|Nhẹ, giá bình dân|d
|1|Lager|Êm, dễ uống|c
4.3|1|Lager|Nhẹ, thanh, hợp uống trong bữa ăn|a
4.9|2|Lager|Đậm đà, được gọi là “Sài Gòn đỏ”|b
4.9|2|Lager|Thơm, êm, hậu vị kéo dài|a
|1|Lager lọc lạnh|Mát, êm, hướng đến người trẻ|d
5|2|Lager|Dòng cao cấp của Bia Saigon, tròn vị|b
5.3|3|Lager|Mạnh và đậm kiểu truyền thống|b
|1|Pilsner|Phiên bản nhẹ, êm hơn 333; dùng hoa bia Đức|a
|1|Lager nhẹ|Rất nhẹ và dễ uống|c
4.6|2|Lager|Hương vị miền Bắc quen thuộc (số liệu lon 330ml)|c
|2|Lager|Dòng cao cấp hơn của Bia Hà Nội|b
|2|Lager|Hướng đến vị rõ, đậm hơn|b
|1|Lager nhẹ|Thanh, nhẹ, hợp người mới|e
5.1|3|Lager|Đậm, rõ vị mạch nha|b
4.7|2|Lager|Cân bằng, gắn với miền Trung|a
|2|Lager|Dòng cao cấp hơn của Huda|b
|1|Lager ướp lạnh|Mát lạnh, nhẹ|c
|1|Lager hương vị|Nhẹ, tươi mát|e
|2|Lager|Vị truyền thống, dễ tiếp cận|d
|2|Pilsner|Vị mạch nha rõ, đắng vừa|b
|1|Lager|Nhẹ, sảng khoái|d
5|1|Bia lúa mì|Thơm cam chanh, ngò, rất ít đắng|e
5|2|Lager|Êm, hơi ngọt hậu|d
|3|Pilsner Đức|Đắng rõ, khô, hợp người thích vị bia đậm|b
4.5|1|Lager|Nhẹ, thường uống kèm lát chanh|a
4.9|1|Bia lúa mì|Đục nhẹ, thơm vỏ cam và hạt ngò|e
5.2|2|Lager|Sạch vị, đắng vừa|a
5|2|Pilsner|Đậm vừa, hậu đắng nhẹ|b
|2|Lager|Vị phổ thông, giá mềm|c
|2|Lager|Dễ uống, giá mềm|d
|2|Lager|Bia địa phương vùng Quảng Ninh|a
|1|Cider táo (không phải bia)|Ngọt, thơm táo, gần như không đắng|e`.split('\n').map(l => l.split('|'));
const FOOD = {a:'Hải sản hấp, gỏi',b:'Thịt nướng, đồ nhậu đậm vị',c:'Lẩu, món cay',d:'Đồ chiên, đậu phộng',e:'Salad, trái cây, món nhẹ'};
const ORIGIN = {Heineken:'Hà Lan',Tiger:'Singapore',Carlsberg:'Đan Mạch',Tuborg:'Đan Mạch','1664 Blanc':'Pháp',Budweiser:'Mỹ',"Beck's":'Đức',Corona:'Mexico',Hoegaarden:'Bỉ',Sapporo:'Nhật Bản','San Miguel':'Philippines',Strongbow:'Anh'};
const LEVEL = ['', 'Nhẹ – hợp người mới thử', 'Vừa – cân bằng', 'Đậm – hợp người quen uống bia'];

showDetail = function (id) {
  const p = products.find(x => x.id === id);
  const [abv, lv, style, taste, food] = INFO[id - 1];
  const rows = [['Xuất xứ thương hiệu', ORIGIN[p.brand] || 'Việt Nam'], ['Loại', style],
    ['Nồng độ cồn', abv ? abv.replace('.', ',') + '%' : 'Xem trên nhãn lon/chai'],
    ['Độ đậm', '●'.repeat(lv) + '○'.repeat(3 - lv) + ' ' + LEVEL[lv]], ['Cảm nhận', taste], ['Món ăn kèm', FOOD[food]]];
  $('#pBody').innerHTML = `<button class="x" data-close aria-label="Đóng">×</button>
    <img class="big" src="${p.image}" alt="${esc(p.name)}"><h2>${esc(p.name)}</h2>
    <p><span class="tag">${CATS[p.category]}</span></p>
    <dl class="spec">${rows.map(r => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>
    <p class="note">Độ đậm, cảm nhận và món ăn kèm là gợi ý tham khảo. Thông số có thể khác theo phiên bản. Người dưới 18 tuổi không được uống rượu bia; đã uống thì không lái xe.</p>
    <p><strong>${money(p.price)}</strong></p>
    <button class="btn" data-add="${p.id}">Thêm vào giỏ hàng</button>`;
  openM($('#pModal'));
};
