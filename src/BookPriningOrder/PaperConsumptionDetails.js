// // import React, { useRef, useState } from 'react';
// // import { Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody, Button, TableContainer } from '@mui/material';
// // import { Print as PrintIcon, ArrowBack as BackIcon } from '@mui/icons-material';
// // import dayjs from 'dayjs';
// // import jsPDF from 'jspdf';

// // import html2canvas from 'html2canvas';

// // const PaperConsumptionDetails = ({ reportData = [], params, onBack }) => {
// //   const reportRef = useRef();
// //   const [printing, setPrinting] = useState(false);

// // const groupedData = reportData.reduce((acc, row) => {
// //   const key = row["Order No."] || row["Particulars / Book Name"];
// //   if (!acc[key]) acc[key] = [];
// //   acc[key].push(row);
// //   return acc;
// // }, {});

// // const today = dayjs();
// // const currentYear = today.month() >= 3 ? today.year() : today.year() - 1;

// // const defaultStartDate = dayjs(`${currentYear}-04-01`);
// // const defaultEndDate = dayjs(`${currentYear + 1}-03-31`);

// // const startDate = params?.startDate
// //   ? dayjs(params.startDate)
// //   : defaultStartDate;

// // const endDate = params?.endDate
// //   ? dayjs(params.endDate)
// //   : defaultEndDate;
// // const handlePrint = async () => {
// //   // ✅ Step 1: Check data
// //   if (!reportData || reportData.length === 0) {
// //     alert("No data to print");
// //     return;
// //   }

// //   setPrinting(true);

// //   try {
// //     // ✅ Step 2: wait for UI render (VERY IMPORTANT 🔥)
// //     await new Promise((resolve) => setTimeout(resolve, 500));

// //     const element = reportRef.current;

// //     const canvas = await html2canvas(element, {
// //       scale: 2,
// //       useCORS: true,
// //       logging: false,
// //     });

// //     const imgData = canvas.toDataURL("image/png");

// //     const pdf = new jsPDF("p", "mm", "a4");

// //     const pdfWidth = pdf.internal.pageSize.getWidth();
// //     const pdfHeight = pdf.internal.pageSize.getHeight();

// //     const imgWidth = pdfWidth;
// //     const imgHeight = (canvas.height * pdfWidth) / canvas.width;

// //     let position = 0;

// //     // ✅ Step 3: Handle multi-page (IMPORTANT 🔥)
// //     if (imgHeight < pdfHeight) {
// //       pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
// //     } else {
// //       let heightLeft = imgHeight;

// //      while (heightLeft > 0) {
// //   pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
// //   heightLeft -= pdfHeight;

// //   if (heightLeft > 0) {
// //     pdf.addPage();
// //     position -= pdfHeight;
// //   }
// // }
// //     }

// //     // ✅ Step 4: Open PDF
// //     window.open(pdf.output("bloburl"), "_blank");

// //   } catch (error) {
// //     console.error("Print Error:", error);
// //   } finally {
// //     setPrinting(false);
// //   }
// // };

// //   return (
// //     <Box sx={{ p: 1, bgcolor: '#f5f5f5', minHeight: '100vh' }}>
// //       <Paper sx={{ p: 1, mb: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
// //         <Button startIcon={<BackIcon />} onClick={onBack} size="small">Back</Button>
// //         <Typography variant="subtitle1" fontWeight="bold">Paper Consumption Details</Typography>
// //         <Button variant="contained" startIcon={<PrintIcon />} onClick={handlePrint} size="small">Print PDF</Button>
// //       </Paper>

// //       {/* Container that forces horizontal content to fit or scroll tightly */}
// //       <TableContainer component={Paper} elevation={3} sx={{ overflowX: 'auto', p: '2mm', backgroundColor: 'white' }}>
// //         <Box ref={reportRef} sx={{ minWidth: '1000px', color: 'black' }}>
          
// //           <Box textAlign="center" mb={1}>
// //             <Typography variant="subtitle2" fontWeight="bold">Phadke Prakashan, Kolhapur.</Typography>
// //             <Typography variant="caption" display="block" sx={{ textDecoration: 'underline', fontWeight: 'bold' }}>Paper Consumption Details</Typography>
// //            <Typography variant="caption">
// //   From {startDate.format('DD-MM-YYYY')} 
// //   to {endDate.format('DD-MM-YYYY')}
// // </Typography>
// //           </Box>

// //           <Table size="small" sx={{ tableLayout: 'fixed', width: '100%' }}>
// //             <TableHead>
// //               <TableRow sx={{ borderTop: '1px solid black', borderBottom: '1px solid black' }}>
// //                 <TableCell sx={th} width="65px">Trans. Dt.</TableCell>
// //                 <TableCell sx={th} width="60px">Order No.</TableCell>
// //                 <TableCell sx={th} width="60px">Book Cd</TableCell>
// //                 <TableCell sx={th}>Particulars / Book Name</TableCell>
// //                 <TableCell sx={th} width="45px" align="right">Copies</TableCell>
// //                 <TableCell sx={th} width="35px" align="center">Fr</TableCell>
// //                 <TableCell sx={th} width="35px" align="center">To</TableCell>
// //                 <TableCell sx={th} width="35px" align="center">Nos</TableCell>
// //                 <TableCell sx={th} width="80px">Plate Maker</TableCell>
// //                 <TableCell sx={th} width="70px">Paper Size</TableCell>
// //                 <TableCell sx={th} width="40px" align="right">Pgs</TableCell>
// //                 <TableCell sx={th} width="55px" align="right">Consum.</TableCell>
// //                 <TableCell sx={th} width="50px" align="right">Reams</TableCell>
// //                 <TableCell sx={th} width="80px">Remarks</TableCell>
// //               </TableRow>
// //             </TableHead>
// //             <TableBody>
// //               {Object.entries(groupedData).map(([key, rows]) => {
// //                const totalConsum = rows.reduce(
// //   (sum, r) => sum + (parseFloat(r["Consum."]) || 0),
// //   0
// // );
// //                 const totalReams = rows.reduce((sum, r) => sum + (parseFloat(r.Reams) || 0), 0);
                
// //                 return (
// //                   <React.Fragment key={key}>
// //                     {/* Header Row for Book */}
// //                     <TableRow sx={rowStyle}>
// //                      <TableCell sx={tdB}>{rows[0]["Trans. Dt."]}</TableCell>
// // <TableCell sx={tdB}>{rows[0]["Order No."]}</TableCell>
// // <TableCell sx={tdB}>{rows[0]["Book Cd"]}</TableCell>
// // <TableCell sx={{ ...tdB, textDecoration: 'underline' }} colSpan={11}>
// //   {rows[0]["Particulars / Book Name"]}
// // </TableCell>
// //                     </TableRow>

// //                     {/* Data Rows */}
// //                     {rows.map((row, i) => (
// //                       <TableRow key={i} sx={rowStyle}>
// //                        <TableCell sx={td}>{row["Particulars / Book Name"]}</TableCell>
// // <TableCell sx={td} align="right">-</TableCell>
// // <TableCell sx={td} align="center">-</TableCell>
// // <TableCell sx={td} align="center">-</TableCell>
// // <TableCell sx={td} align="center">-</TableCell>
// // <TableCell sx={td}>-</TableCell>
// // <TableCell sx={td}>-</TableCell>
// // <TableCell sx={td} align="right">-</TableCell>
// // <TableCell sx={td} align="right">{row["Consum."]}</TableCell>
// // <TableCell sx={td} align="right">-</TableCell>
// // <TableCell sx={td}>-</TableCell>
// //                       </TableRow>
// //                     ))}

// //                     {/* Compact Subtotal */}
// //                     <TableRow sx={rowStyle}>
// //                       <TableCell colSpan={10} />
// //                       <TableCell sx={tdB} align="right">Total:</TableCell>
// //                       <TableCell sx={subTotalStyle} align="right">{totalConsum.toFixed(2)}</TableCell>
// //                       <TableCell sx={subTotalStyle} align="right">{totalReams.toFixed(2)}</TableCell>
// //                       <TableCell />
// //                     </TableRow>
// //                   </React.Fragment>
// //                 );
// //               })}
// //             </TableBody>
// //           </Table>
// //         </Box>
// //       </TableContainer>
// //     </Box>
// //   );
// // };

// // // Extremely compact legacy styles
// // const th = { 
// //   fontSize: '9px', 
// //   fontWeight: 'bold', 
// //   color: 'black', 
// //   border: 'none', 
// //   p: '2px', 
// //   whiteSpace: 'nowrap',
// //   lineHeight: 1
// // };

// // const td = { 
// //   fontSize: '9px', 
// //   color: 'black', 
// //   border: 'none', 
// //   p: '2px', 
// //   whiteSpace: 'nowrap',
// //   overflow: 'hidden',
// //   textOverflow: 'ellipsis' 
// // };

// // const tdB = { ...td, fontWeight: 'bold' };

// // const rowStyle = { '&:hover': { bgcolor: '#f9f9f9' }, height: '18px' };

// // const subTotalStyle = { 
// //   fontWeight: 'bold', 
// //   fontSize: '9px', 
// //   borderTop: '1px solid black', 
// //   borderBottom: '1.5px solid black', 
// //   p: '2px' 
// // };

// // export default PaperConsumptionDetails;




















































// import React, { useRef, useState } from 'react';
// import { Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody, Button, TableContainer } from '@mui/material';
// import { Print as PrintIcon, ArrowBack as BackIcon } from '@mui/icons-material';
// import dayjs from 'dayjs';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';

// const PaperConsumptionDetails = ({ reportData = [], params, onBack }) => {
//   const reportRef = useRef();
//   const [printing, setPrinting] = useState(false);

//   // ✅ SAFE DATA
//   const safeData = Array.isArray(reportData) ? reportData : [];

//   // ✅ GROUP DATA
//   const groupedData = safeData.reduce((acc, row) => {
//     const key = row["Order No."] || row["Particulars / Book Name"];
//     if (!acc[key]) acc[key] = [];
//     acc[key].push(row);
//     return acc;
//   }, {});

//   // ✅ FINANCIAL YEAR
//   const today = dayjs();
//   const currentYear = today.month() >= 3 ? today.year() : today.year() - 1;

//   const startDate = params?.startDate
//     ? dayjs(params.startDate)
//     : dayjs(`${currentYear}-04-01`);

//   const endDate = params?.endDate
//     ? dayjs(params.endDate)
//     : dayjs(`${currentYear + 1}-03-31`);

//   // ✅ PRINT FUNCTION (FIXED)
//   const handlePrint = async () => {
//     if (safeData.length === 0) {
//       alert("No data to print");
//       return;
//     }

//     setPrinting(true);

//     try {
//       await new Promise((resolve) => setTimeout(resolve, 500));

//       const canvas = await html2canvas(reportRef.current, {
//         scale: 2,
//         useCORS: true
//       });

//       const imgData = canvas.toDataURL("image/png");
//       const pdf = new jsPDF("p", "mm", "a4");

//       const pdfWidth = pdf.internal.pageSize.getWidth();
//       const pdfHeight = pdf.internal.pageSize.getHeight();

//       const imgWidth = pdfWidth;
//       const imgHeight = (canvas.height * pdfWidth) / canvas.width;

//       let heightLeft = imgHeight;
//       let position = 0;

//       // ✅ MULTI PAGE FIX
//       while (heightLeft > 0) {
//         pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
//         heightLeft -= pdfHeight;

//         if (heightLeft > 0) {
//           pdf.addPage();
//           position -= pdfHeight;
//         }
//       }

//       window.open(pdf.output("bloburl"), "_blank");

//     } catch (error) {
//       console.error("Print Error:", error);
//     } finally {
//       setPrinting(false);
//     }
//   };

//   return (
//     <Box sx={{ p: 1, bgcolor: '#f5f5f5', minHeight: '100vh' }}>
      
//       {/* HEADER */}
//       <Paper sx={{ p: 1, mb: 1, display: 'flex', justifyContent: 'space-between' }}>
//         <Button startIcon={<BackIcon />} onClick={onBack}>Back</Button>
//         <Typography fontWeight="bold">Paper Consumption Details</Typography>
//         <Button variant="contained" startIcon={<PrintIcon />} onClick={handlePrint}>
//           Print PDF
//         </Button>
//       </Paper>

//       {/* ✅ NO DATA CHECK */}
//       {safeData.length === 0 ? (
//         <Typography align="center" mt={3}>No Data Found</Typography>
//       ) : (

//       <TableContainer component={Paper}>
//         <Box ref={reportRef} sx={{ minWidth: '1000px', color: 'black' }}>

//           {/* TITLE */}
//           <Box textAlign="center" mb={1}>
//             <Typography fontWeight="bold">Phadke Prakashan, Kolhapur.</Typography>
//             <Typography sx={{ textDecoration: 'underline', fontWeight: 'bold' }}>
//               Paper Consumption Details
//             </Typography>
//             <Typography>
//               From {startDate.format('DD-MM-YYYY')} to {endDate.format('DD-MM-YYYY')}
//             </Typography>
//           </Box>

//           <Table size="small">
//             <TableHead>
//               <TableRow>
//                 <TableCell>Trans. Dt.</TableCell>
//                 <TableCell>Order No.</TableCell>
//                 <TableCell>Book Cd</TableCell>
//                 <TableCell>Particulars</TableCell>
//                 <TableCell align="right">Consum.</TableCell>
//               </TableRow>
//             </TableHead>

//             <TableBody>
//               {Object.entries(groupedData).map(([key, rows]) => {
//                 const total = rows.reduce(
//                   (sum, r) => sum + (parseFloat(r["Consum."]) || 0),
//                   0
//                 );

//                 return (
//                   <React.Fragment key={key}>
//                     {rows.map((row, i) => (
//                       <TableRow key={i}>
//                         <TableCell>{row["Trans. Dt."]}</TableCell>
//                         <TableCell>{row["Order No."]}</TableCell>
//                         <TableCell>{row["Book Cd"]}</TableCell>
//                         <TableCell>{row["Particulars / Book Name"]}</TableCell>
//                         <TableCell align="right">{row["Consum."]}</TableCell>
//                       </TableRow>
//                     ))}

//                     <TableRow>
//                       <TableCell colSpan={4} align="right"><b>Total</b></TableCell>
//                       <TableCell align="right"><b>{total}</b></TableCell>
//                     </TableRow>
//                   </React.Fragment>
//                 );
//               })}
//             </TableBody>
//           </Table>

//         </Box>
//       </TableContainer>
//       )}
//     </Box>
//   );
// };

// export default PaperConsumptionDetails;




















































import React, { useRef, useState, useEffect } from 'react';
import { Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody, Button, TableContainer } from '@mui/material';
import { Print as PrintIcon, ArrowBack as BackIcon } from '@mui/icons-material';
import dayjs from 'dayjs';
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import html2canvas from 'html2canvas';
import axios from 'axios';

const PaperConsumptionDetails = ({ params, onBack }) => {
  const reportRef = useRef();
  const [printing, setPrinting] = useState(false);
  const [reportData, setReportData] = useState([]);
  const [activeCompany, setActiveCompany] = useState(null);

  // ✅ FINANCIAL YEAR AUTO
  const today = dayjs();
  const currentYear = today.month() >= 3 ? today.year() : today.year() - 1;

  const startDate = dayjs(`${currentYear}-04-01`);
  const endDate = dayjs(`${currentYear + 1}-03-31`);

  // ✅ API CALL (MAIN FIX 🔥)
  useEffect(() => {
    fetchData();
  }, []);


  useEffect(() => {
  const selected = localStorage.getItem("SelectedCompany");

  if (selected) {
    try {
      const parsed = JSON.parse(selected);
      setActiveCompany(parsed);
    } catch (e) {
      console.error("Company parse error", e);
    }
  }
}, []);





  const fetchData = async () => {
    try {
      const response = await axios.get(
        "https://publication.microtechsolutions.net.in/php/get/getBookPrintingOrder.php",
        {
          params: {
          startdate: "2025-05-01",
enddate: "2026-03-01",
            pressname: "",
            papersize: "",
            bookname: "",
            reportType: "Paper Consumption Details",
            CompanyId: ""
          }
        }
      );

      console.log("API DATA:", response.data);

      // ✅ IMPORTANT
      setReportData(response.data.data || []);

    } catch (error) {
      console.error("API Error:", error);
    }
  };

  // ✅ GROUP DATA
  const groupedData = reportData.reduce((acc, row) => {
    const key = row["Order No."] || row["Particulars / Book Name"];
    if (!acc[key]) acc[key] = [];
    acc[key].push(row);
    return acc;
  }, {});

  // ✅ PRINT FUNCTION
  const handlePrint = () => {
  if (reportData.length === 0) {
    alert("No data to print");
    return;
  }

  const doc = new jsPDF("p", "mm", "a4");

  // ✅ HEADER FUNCTION
  const addHeader = () => {
    doc.setFontSize(14);
    doc.text(
      activeCompany
        ? `${activeCompany.CompanyName}, ${activeCompany.Address1}`
        : "No Company Selected",
      105,
      10,
      { align: "center" }
    );

    doc.setFontSize(12);
    doc.text("Paper Consumption Details", 105, 16, { align: "center" });

    doc.text(
      `From ${startDate.format("DD-MM-YYYY")} to ${endDate.format("DD-MM-YYYY")}`,
      105,
      22,
      { align: "center" }
    );
  };

  const tableData = [];

  Object.entries(groupedData).forEach(([key, rows]) => {
    rows.forEach((row) => {
      tableData.push([
        row["Trans. Dt."] || "",
        row["Order No."] || "",
        row["Book Cd"] || "",
        row["Particulars / Book Name"] || "",
        row["Consum."] || ""
      ]);
    });

    const total = rows.reduce(
      (sum, r) => sum + (parseFloat(r["Consum."]) || 0),
      0
    );

    tableData.push(["", "", "", "Total", total]);
  });

  autoTable(doc, {
    startY: 28,
    head: [["Trans. Dt.", "Order No.", "Book Cd", "Particulars", "Consum."]],
    body: tableData,

    didDrawPage: () => {
      addHeader();
    },

    styles: {
      fontSize: 9,
      cellPadding: 2
    },

    headStyles: {
      fillColor: [220, 220, 220],
      textColor: 0,
      halign: "center"
    },

    columnStyles: {
      4: { halign: "right" }
    }
  });

  // ✅ OPEN IN NEW TAB (NOT DOWNLOAD)
  window.open(doc.output("bloburl"), "_blank");
};

  return (
    <Box sx={{ p: 2 }}>
      
      {/* HEADER */}
      <Paper sx={{ p: 1, mb: 2, display: 'flex', justifyContent: 'space-between' }}>
        <Button startIcon={<BackIcon />} onClick={onBack}>Back</Button>
        <Typography fontWeight="bold">Paper Consumption Details</Typography>
        <Button variant="contained" onClick={handlePrint} startIcon={<PrintIcon />}>
          Print PDF
        </Button>
      </Paper>

      {/* NO DATA */}
      {reportData.length === 0 ? (
        <Typography align="center">Loading or No Data Found...</Typography>
      ) : (

      <TableContainer component={Paper}>
        <Box ref={reportRef}>

          {/* TITLE */}
        <Box textAlign="center" mb={2}>
  <Typography fontWeight="bold">
    {activeCompany 
      ? `${activeCompany.CompanyName}, ${activeCompany.Address1}` 
      : "No Company Selected"}
  </Typography>

  <Typography fontWeight="bold">
    Paper Consumption Details
  </Typography>

  <Typography>
    From {startDate.format("DD-MM-YYYY")} to {endDate.format("DD-MM-YYYY")}
  </Typography>
</Box>

          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Trans. Dt.</TableCell>
                <TableCell>Order No.</TableCell>
                <TableCell>Book Cd</TableCell>
                <TableCell>Particulars</TableCell>
                <TableCell align="right">Consum.</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {Object.entries(groupedData).map(([key, rows]) => {
                const total = rows.reduce(
                  (sum, r) => sum + (parseFloat(r["Consum."]) || 0),
                  0
                );

                return (
                  <React.Fragment key={key}>
                    {rows.map((row, i) => (
                      <TableRow key={i}>
                        <TableCell>{row["Trans. Dt."]}</TableCell>
                        <TableCell>{row["Order No."]}</TableCell>
                        <TableCell>{row["Book Cd"]}</TableCell>
                        <TableCell>{row["Particulars / Book Name"]}</TableCell>
                        <TableCell align="right">{row["Consum."]}</TableCell>
                      </TableRow>
                    ))}

                    <TableRow>
                      <TableCell colSpan={4} align="right"><b>Total</b></TableCell>
                      <TableCell align="right"><b>{total}</b></TableCell>
                    </TableRow>
                  </React.Fragment>
                );
              })}
            </TableBody>
          </Table>

        </Box>
      </TableContainer>
      )}
    </Box>
  );
};

export default PaperConsumptionDetails;