import React, { useState } from 'react';

const MatrixAdditionVisualizer = () => {
  const [inputRows, setInputRows] = useState(2);
  const [inputCols, setInputCols] = useState(2);
  const [matrixA, setMatrixA] = useState([[1, 2], [3, 4]]);
  const [matrixB, setMatrixB] = useState([[5, 6], [7, 8]]);
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [variables, setVariables] = useState({});
  const [currentLine, setCurrentLine] = useState(-1);
  const [traceHistory, setTraceHistory] = useState([]);
  const [isComplete, setIsComplete] = useState(false);
  const [arrays, setArrays] = useState({
    a: [],
    b: [],
    res: []
  });

  const codeLines = [
    '#include <iostream>',
    'using namespace std;',
    'int main() {',
    '    int row,col;',
    '    ',
    '    cin>>row;',
    '    cin>>col;',
    '    ',
    '    int a[row][col],b[row][col],res[row][col];',
    '    ',
    '    //First Matrix Input',
    '    ',
    '    for(int i=0;i<row;i++){',
    '        for(int j=0;j<col;j++){',
    '            cin>>a[i][j];',
    '        }',
    '    }',
    '    ',
    '    //Second Matrix Input',
    '    ',
    '    for(int i=0;i<row;i++){',
    '        for(int j=0;j<col;j++){',
    '            cin>>b[i][j];',
    '        }',
    '    }',
    '    ',
    '    //Adding Two Matrices',
    '    ',
    '    for(int i=0;i<row;i++){',
    '        for(int j=0;j<col;j++){',
    '            res[i][j] = a[i][j] + b[i][j];',
    '        }',
    '    }',
    '    ',
    '    //Printing the result',
    '    ',
    '    for(int i=0;i<row;i++){',
    '        for(int j=0;j<col;j++){',
    '            cout<<res[i][j]<<" ";',
    '        }',
    '        cout<<endl;',
    '    }',
    '}'
  ];

  const initializeMatrix = (rows, cols, defaultValue = 0) => {
    return Array(rows).fill(null).map(() => Array(cols).fill(defaultValue));
  };

  const generateSteps = () => {
    const steps = [];
    const row = inputRows;
    const col = inputCols;
    let i, j;
    
    // Initialize arrays
    let a = initializeMatrix(row, col);
    let b = initializeMatrix(row, col);
    let res = initializeMatrix(row, col);

    // Step 1: Variable declaration
    steps.push({
      line: 3,
      description: 'Declare variables: row, col',
      variables: { row: null, col: null, i: null, j: null },
      arrays: { a: [], b: [], res: [] },
      highlightedCell: null
    });

    // Step 2-3: Input row and col
    steps.push({
      line: 5,
      description: `Read row = ${row}`,
      variables: { row: row, col: null, i: null, j: null },
      arrays: { a: [], b: [], res: [] },
      highlightedCell: null
    });

    steps.push({
      line: 6,
      description: `Read col = ${col}`,
      variables: { row: row, col: col, i: null, j: null },
      arrays: { a: [], b: [], res: [] },
      highlightedCell: null
    });

    // Step 4: Array declaration
    steps.push({
      line: 8,
      description: `Declare arrays: a[${row}][${col}], b[${row}][${col}], res[${row}][${col}]`,
      variables: { row: row, col: col, i: null, j: null },
      arrays: { a: a, b: b, res: res },
      highlightedCell: null
    });

    // First Matrix Input
    for (i = 0; i < row; i++) {
      // Outer loop condition check
      steps.push({
        line: 12,
        description: `Check outer loop: i < row → ${i} < ${row} → ${i < row}`,
        variables: { row: row, col: col, i: i, j: null },
        arrays: { a: JSON.parse(JSON.stringify(a)), b: JSON.parse(JSON.stringify(b)), res: JSON.parse(JSON.stringify(res)) },
        highlightedCell: null,
        loopInfo: `First matrix input - Row ${i}`
      });

      for (j = 0; j < col; j++) {
        // Inner loop condition check
        steps.push({
          line: 13,
          description: `Check inner loop: j < col → ${j} < ${col} → ${j < col}`,
          variables: { row: row, col: col, i: i, j: j },
          arrays: { a: JSON.parse(JSON.stringify(a)), b: JSON.parse(JSON.stringify(b)), res: JSON.parse(JSON.stringify(res)) },
          highlightedCell: null,
          loopInfo: `First matrix input - Position [${i}][${j}]`
        });

        // Input value
        const inputValue = matrixA[i][j];
        a[i][j] = inputValue;
        steps.push({
          line: 14,
          description: `Read a[${i}][${j}] = ${inputValue}`,
          variables: { row: row, col: col, i: i, j: j },
          arrays: { a: JSON.parse(JSON.stringify(a)), b: JSON.parse(JSON.stringify(b)), res: JSON.parse(JSON.stringify(res)) },
          highlightedCell: { matrix: 'a', row: i, col: j },
          loopInfo: `First matrix input`
        });
      }
    }

    // Second Matrix Input
    for (i = 0; i < row; i++) {
      steps.push({
        line: 20,
        description: `Check outer loop: i < row → ${i} < ${row} → ${i < row}`,
        variables: { row: row, col: col, i: i, j: null },
        arrays: { a: JSON.parse(JSON.stringify(a)), b: JSON.parse(JSON.stringify(b)), res: JSON.parse(JSON.stringify(res)) },
        highlightedCell: null,
        loopInfo: `Second matrix input - Row ${i}`
      });

      for (j = 0; j < col; j++) {
        steps.push({
          line: 21,
          description: `Check inner loop: j < col → ${j} < ${col} → ${j < col}`,
          variables: { row: row, col: col, i: i, j: j },
          arrays: { a: JSON.parse(JSON.stringify(a)), b: JSON.parse(JSON.stringify(b)), res: JSON.parse(JSON.stringify(res)) },
          highlightedCell: null,
          loopInfo: `Second matrix input - Position [${i}][${j}]`
        });

        const inputValue = matrixB[i][j];
        b[i][j] = inputValue;
        steps.push({
          line: 22,
          description: `Read b[${i}][${j}] = ${inputValue}`,
          variables: { row: row, col: col, i: i, j: j },
          arrays: { a: JSON.parse(JSON.stringify(a)), b: JSON.parse(JSON.stringify(b)), res: JSON.parse(JSON.stringify(res)) },
          highlightedCell: { matrix: 'b', row: i, col: j },
          loopInfo: `Second matrix input`
        });
      }
    }

    // Matrix Addition
    for (i = 0; i < row; i++) {
      steps.push({
        line: 28,
        description: `Check outer loop: i < row → ${i} < ${row} → ${i < row}`,
        variables: { row: row, col: col, i: i, j: null },
        arrays: { a: JSON.parse(JSON.stringify(a)), b: JSON.parse(JSON.stringify(b)), res: JSON.parse(JSON.stringify(res)) },
        highlightedCell: null,
        loopInfo: `Matrix addition - Row ${i}`
      });

      for (j = 0; j < col; j++) {
        steps.push({
          line: 29,
          description: `Check inner loop: j < col → ${j} < ${col} → ${j < col}`,
          variables: { row: row, col: col, i: i, j: j },
          arrays: { a: JSON.parse(JSON.stringify(a)), b: JSON.parse(JSON.stringify(b)), res: JSON.parse(JSON.stringify(res)) },
          highlightedCell: null,
          loopInfo: `Matrix addition - Position [${i}][${j}]`
        });

        const sum = a[i][j] + b[i][j];
        res[i][j] = sum;
        steps.push({
          line: 30,
          description: `res[${i}][${j}] = a[${i}][${j}] + b[${i}][${j}] = ${a[i][j]} + ${b[i][j]} = ${sum}`,
          variables: { row: row, col: col, i: i, j: j },
          arrays: { a: JSON.parse(JSON.stringify(a)), b: JSON.parse(JSON.stringify(b)), res: JSON.parse(JSON.stringify(res)) },
          highlightedCell: { matrix: 'res', row: i, col: j },
          loopInfo: `Matrix addition`
        });
      }
    }

    // Printing (simplified)
    steps.push({
      line: 36,
      description: 'Print the result matrix',
      variables: { row: row, col: col, i: null, j: null },
      arrays: { a: JSON.parse(JSON.stringify(a)), b: JSON.parse(JSON.stringify(b)), res: JSON.parse(JSON.stringify(res)) },
      highlightedCell: null,
      output: res.map(row => row.join(' ')).join('\n')
    });

    return steps;
  };

  const startVisualization = () => {
    if (inputRows < 1 || inputCols < 1 || inputRows > 5 || inputCols > 5) {
      alert('Please enter valid dimensions (1-5 for both rows and columns)');
      return;
    }

    // Initialize matrices with proper dimensions
    const newMatrixA = initializeMatrix(inputRows, inputCols);
    const newMatrixB = initializeMatrix(inputRows, inputCols);
    
    // Fill with current values or defaults
    for (let i = 0; i < inputRows; i++) {
      for (let j = 0; j < inputCols; j++) {
        newMatrixA[i][j] = matrixA[i] && matrixA[i][j] !== undefined ? matrixA[i][j] : Math.floor(Math.random() * 10);
        newMatrixB[i][j] = matrixB[i] && matrixB[i][j] !== undefined ? matrixB[i][j] : Math.floor(Math.random() * 10);
      }
    }
    
    setMatrixA(newMatrixA);
    setMatrixB(newMatrixB);
    
    const steps = generateSteps();
    setTraceHistory(steps);
    setCurrentStep(0);
    setCurrentLine(steps[0].line);
    setVariables(steps[0].variables);
    setArrays(steps[0].arrays);
    setIsRunning(true);
    setIsComplete(false);
  };

  const nextStep = () => {
    if (currentStep < traceHistory.length - 1) {
      const nextStepIndex = currentStep + 1;
      const step = traceHistory[nextStepIndex];
      setCurrentStep(nextStepIndex);
      setCurrentLine(step.line);
      setVariables(step.variables);
      setArrays(step.arrays);
      if (nextStepIndex === traceHistory.length - 1) {
        setIsComplete(true);
      }
    }
  };

  const reset = () => {
    setIsRunning(false);
    setCurrentStep(0);
    setCurrentLine(-1);
    setVariables({});
    setArrays({ a: [], b: [], res: [] });
    setTraceHistory([]);
    setIsComplete(false);
  };

  const updateMatrixValue = (matrix, i, j, value) => {
    const newMatrix = matrix === 'A' ? [...matrixA] : [...matrixB];
    newMatrix[i][j] = parseInt(value) || 0;
    if (matrix === 'A') {
      setMatrixA(newMatrix);
    } else {
      setMatrixB(newMatrix);
    }
  };

  const renderMatrix = (matrix, name, highlightCell = null) => {
    if (!matrix || matrix.length === 0) return null;

    return (
      <div className="mb-4">
        <h4 className="font-bold text-white mb-2">{name}</h4>
        <div className="inline-block border-2 border-yellow-400">
          {matrix.map((row, i) => (
            <div key={i} className="flex">
              {row.map((cell, j) => (
                <div
                  key={j}
                  className={`w-16 h-12 border border-gray-600 flex items-center justify-center text-white font-mono ${
                    highlightCell && highlightCell.matrix === name.toLowerCase() && 
                    highlightCell.row === i && highlightCell.col === j
                      ? 'bg-yellow-500 text-black font-bold'
                      : 'bg-gray-800'
                  }`}
                >
                  {cell}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderVariableTable = () => (
    <div className="bg-gray-800 border-2 border-yellow-400 p-4 mb-4">
      <h4 className="font-bold text-white mb-2">main</h4>
      <table className="w-full text-white">
        <tbody>
          {Object.entries(variables).map(([key, value]) => (
            <tr key={key} className="border-b border-gray-600">
              <td className="py-1 px-2 font-mono">{key}</td>
              <td className="py-1 px-2 font-mono">{value !== null ? value : 'undefined'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const currentStepData = traceHistory[currentStep];

  return (
    <div className="flex h-screen bg-gray-900">
      {/* Left side - Code */}
      <div className="w-1/2 p-4 bg-gray-900 text-white">
        <div className="mb-4">
          <h2 className="text-xl font-bold mb-2">Matrix Addition C++ Code</h2>
          {!isRunning && (
            <div className="mb-4 space-y-2">
              <div className="flex space-x-2">
                <div>
                  <label className="block text-sm mb-1">Rows:</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={inputRows}
                    onChange={(e) => setInputRows(parseInt(e.target.value) || 2)}
                    className="px-2 py-1 bg-gray-800 border border-gray-600 rounded text-white w-20"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-1">Columns:</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    value={inputCols}
                    onChange={(e) => setInputCols(parseInt(e.target.value) || 2)}
                    className="px-2 py-1 bg-gray-800 border border-gray-600 rounded text-white w-20"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-1">Matrix A:</label>
                  <div className="space-y-1">
                    {Array(inputRows).fill(0).map((_, i) => (
                      <div key={i} className="flex space-x-1">
                        {Array(inputCols).fill(0).map((_, j) => (
                          <input
                            key={j}
                            type="number"
                            value={matrixA[i] ? matrixA[i][j] || 0 : 0}
                            onChange={(e) => updateMatrixValue('A', i, j, e.target.value)}
                            className="w-12 px-1 py-1 bg-gray-800 border border-gray-600 rounded text-white text-center text-sm"
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm mb-1">Matrix B:</label>
                  <div className="space-y-1">
                    {Array(inputRows).fill(0).map((_, i) => (
                      <div key={i} className="flex space-x-1">
                        {Array(inputCols).fill(0).map((_, j) => (
                          <input
                            key={j}
                            type="number"
                            value={matrixB[i] ? matrixB[i][j] || 0 : 0}
                            onChange={(e) => updateMatrixValue('B', i, j, e.target.value)}
                            className="w-12 px-1 py-1 bg-gray-800 border border-gray-600 rounded text-white text-center text-sm"
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <button
                onClick={startVisualization}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded font-medium"
              >
                Start Visualization
              </button>
            </div>
          )}
        </div>
        
        <div className="font-mono text-sm overflow-y-auto" style={{ maxHeight: '60vh' }}>
          {codeLines.map((line, index) => (
            <div
              key={index}
              className={`px-2 py-1 ${
                currentLine === index 
                  ? 'bg-yellow-500 text-black font-bold' 
                  : 'text-gray-300'
              }`}
            >
              <span className="text-gray-500 mr-3">{index + 1}</span>
              {line}
            </div>
          ))}
        </div>
      </div>

      {/* Right side - Visualization */}
      <div className="w-1/2 p-4 bg-gray-900 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4 text-white">Execution Visualization</h2>
        
        {isRunning && (
          <div className="mb-4">
            <div className="flex gap-2 mb-4 fixed top-0">
              <button
                onClick={nextStep}
                disabled={isComplete}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white rounded font-medium"
              >
                {isComplete ? 'Completed' : 'Next Step'}
              </button>
              <button
                onClick={reset}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded font-medium"
              >
                Reset
              </button>
            </div>
            
            <div className="text-sm text-gray-400 mb-4">
              Step {currentStep + 1} of {traceHistory.length}
            </div>

            {/* Current Step Info */}
            {currentStepData && (
              <div className="mb-4 p-3 bg-blue-900 border border-blue-600 rounded">
                <h3 className="font-bold text-blue-200">Current Step:</h3>
                <p className="text-blue-100">{currentStepData.description}</p>
                {currentStepData.loopInfo && (
                  <p className="text-blue-300 text-sm mt-1">{currentStepData.loopInfo}</p>
                )}
                {currentStepData.output && (
                  <div className="mt-2 p-2 bg-green-900 rounded">
                    <p className="text-green-200 font-mono whitespace-pre">{currentStepData.output}</p>
                  </div>
                )}
              </div>
            )}

            {/* Variables Table */}
            {renderVariableTable()}

            {/* Arrays Display */}
            <div className="space-y-4">
              {arrays.a.length > 0 && renderMatrix(arrays.a, 'a', currentStepData?.highlightedCell)}
              {arrays.b.length > 0 && renderMatrix(arrays.b, 'b', currentStepData?.highlightedCell)}
              {arrays.res.length > 0 && renderMatrix(arrays.res, 'res', currentStepData?.highlightedCell)}
            </div>
          </div>
        )}

        {/* Instructions */}
        {!isRunning && (
          <div className="text-gray-400">
            <p>Configure matrix dimensions and values above, then click "Start Visualization" to begin the step-by-step execution of the matrix addition algorithm.</p>
            <br />
            <p>This program:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Reads matrix dimensions (row and col)</li>
              <li>Declares three 2D arrays: a, b, and res</li>
              <li>Inputs values for matrix a</li>
              <li>Inputs values for matrix b</li>
              <li>Adds corresponding elements: res[i][j] = a[i][j] + b[i][j]</li>
              <li>Prints the resulting matrix</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default MatrixAdditionVisualizer;