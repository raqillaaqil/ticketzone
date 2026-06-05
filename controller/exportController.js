const { response } = require('../helpers/response.formatter');
const { Transaction, Ticket, Concert, User } = require('../models');
const ExcelJS = require('exceljs');
const PDFDocument = require('pdfkit');

const exportExcel = async (req, res) => {
    try {
        const transactions = await Transaction.findAll({
            include: [
                User,
                {
                    model: Ticket,
                    include: [Concert]
                }
            ]
        });

        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet('Transaksi');

        sheet.columns = [
            { header: 'No', key: 'no', width: 5 },
            { header: 'Nama User', key: 'user_name', width: 20 },
            { header: 'Konser', key: 'concert_title', width: 25 },
            { header: 'Kategori', key: 'category', width: 12 },
            { header: 'Jumlah', key: 'quantity', width: 10 },
            { header: 'Total Bayar', key: 'total_price', width: 18 },
            { header: 'Metode', key: 'payment_method', width: 20 },
            { header: 'Status', key: 'status', width: 12 },
        ];

        sheet.getRow(1).eachCell(cell => {
            cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEC4899' } };
            cell.alignment = { horizontal: 'center' };
        });

        transactions.forEach((trx, index) => {
            sheet.addRow({
                no: index + 1,
                user_name: trx.User?.name || '-',
                concert_title: trx.Ticket?.Concert?.title || '-',
                category: trx.Ticket?.category || '-',
                quantity: trx.quantity,
                total_price: trx.total_price,
                payment_method: trx.payment_method,
                status: trx.status
            });
        });

        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename=transaksi_ticketzone.xlsx');

        await workbook.xlsx.write(res);
        res.end();

    } catch (error) {
        return res.status(500).json(response(500, "server error", error.message));
    }
};

const exportPDF = async (req, res) => {
    try {
        const transactions = await Transaction.findAll({
            include: [
                User,
                {
                    model: Ticket,
                    include: [Concert]
                }
            ]
        });

        const doc = new PDFDocument({ margin: 40, size: 'A4' });

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=transaksi_ticketzone.pdf');
        doc.pipe(res);

        doc.fontSize(18).font('Helvetica-Bold').text('TicketZone', { align: 'center' });
        doc.fontSize(12).font('Helvetica').text('Laporan Data Transaksi', { align: 'center' });
        doc.moveDown();
        doc.moveTo(40, doc.y).lineTo(555, doc.y).stroke();
        doc.moveDown();

        const tableTop = doc.y;
        const col = { no: 40, user: 70, concert: 180, cat: 300, qty: 355, total: 390, status: 490 };

        doc.fontSize(9).font('Helvetica-Bold');
        doc.text('No', col.no, tableTop);
        doc.text('Nama User', col.user, tableTop);
        doc.text('Konser', col.concert, tableTop);
        doc.text('Kategori', col.cat, tableTop);
        doc.text('Qty', col.qty, tableTop);
        doc.text('Total', col.total, tableTop);
        doc.text('Status', col.status, tableTop);

        doc.moveTo(40, doc.y + 5).lineTo(555, doc.y + 5).stroke();
        doc.moveDown(0.5);

        doc.font('Helvetica').fontSize(8);
        transactions.forEach((trx, index) => {
            if (doc.y > 720) doc.addPage();
            const rowY = doc.y;
            doc.text(String(index + 1), col.no, rowY);
            doc.text(trx.User?.name || '-', col.user, rowY);
            doc.text(trx.Ticket?.Concert?.title || '-', col.concert, rowY, { width: 110 });
            doc.text(trx.Ticket?.category || '-', col.cat, rowY);
            doc.text(String(trx.quantity), col.qty, rowY);
            doc.text(`Rp ${Number(trx.total_price).toLocaleString('id-ID')}`, col.total, rowY, { width: 95 });
            doc.text(trx.status, col.status, rowY);
            doc.moveDown(0.8);
        });

        doc.end();

    } catch (error) {
        return res.status(500).json(response(500, "server error", error.message));
    }
};

module.exports = { exportExcel, exportPDF };    