import React, { useState } from 'react';

const PalindromeVisualizer = () => {
  const [inputValue, setInputValue] = useState('121');
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [variables, setVariables] = useState({
    num: null,
    temp: null,
    rev: null,
    rem: null
  });
  const [currentLine, setCurrentLine] = useState(-1);
  const [traceHistory, setTraceHistory] = useState([]);
  const [isComplete, setIsComplete] = useState(false);
  const [output, setOutput] = useState('');

  const codeLines = [
    '#include <iostream>',
    'using namespace std;',
    'int main() {',
    '    int num,temp,rev=0,rem;',
    '    cin>>num;',
    '    temp = num;',
    '    while(num!=0){',
    '        rem = num % 10;',
    '        rev = rev*10 + rem;',
    '        num = num/10;',
    '    }',
    '    ',
    '    if(rev==temp){',
    '        cout<<"Palindrome";',
    '    }',
    '    else{',
    '        cout<<"Not a Palindrome";',
    '    }',
    '}'
  ];

  const generateSteps = (inputNum) => {
    const steps = [];
    let num = parseInt(inputNum);
    let temp = num;
    let rev = 0;
    let rem;
    
    // Step 1: Variable declaration
    steps.push({
      line: 3,
      description: 'Declare variables: num, temp, rev=0, rem',
      variables: { num: null, temp: null, rev: 0, rem: null },
      condition: ''
    });
    
    // Step 2: Input
    steps.push({
      line: 4,
      description: `Read input: num = ${num}`,
      variables: { num: num, temp: null, rev: 0, rem: null },
      condition: ''
    });
    
    // Step 3: Initialize temp
    steps.push({
      line: 5,
      description: `temp = num = ${num}`,
      variables: { num: num, temp: num, rev: 0, rem: null },
      condition: ''
    });
    
    // While loop iterations
    let iteration = 1;
    while (num !== 0) {
      // Check condition
      steps.push({
        line: 6,
        description: `Check condition: num != 0 → ${num} != 0 → ${num !== 0}`,
        variables: { num: num, temp: temp, rev: rev, rem: rem },
        condition: `${num} != 0 → ${num !== 0}`,
        iteration: iteration
      });
      
      // Calculate remainder
      rem = num % 10;
      steps.push({
        line: 7,
        description: `rem = num % 10 → ${num} % 10 = ${rem}`,
        variables: { num: num, temp: temp, rev: rev, rem: rem },
        condition: '',
        iteration: iteration
      });
      
      // Update reverse
      const oldRev = rev;
      rev = rev * 10 + rem;
      steps.push({
        line: 8,
        description: `rev = rev*10 + rem → ${oldRev}*10 + ${rem} = ${rev}`,
        variables: { num: num, temp: temp, rev: rev, rem: rem },
        condition: '',
        iteration: iteration
      });
      
      // Update num
      const oldNum = num;
      num = Math.floor(num / 10);
      steps.push({
        line: 9,
        description: `num = num/10 → ${oldNum}/10 = ${num}`,
        variables: { num: num, temp: temp, rev: rev, rem: rem },
        condition: '',
        iteration: iteration
      });
      
      iteration++;
    }
    
    // Final condition check
    steps.push({
      line: 6,
      description: `Check condition: num != 0 → ${num} != 0 → ${num !== 0}`,
      variables: { num: num, temp: temp, rev: rev, rem: rem },
      condition: `${num} != 0 → false (exit loop)`
    });
    
    // If condition
    const isPalindrome = rev === temp;
    steps.push({
      line: 12,
      description: `Check: rev == temp → ${rev} == ${temp} → ${isPalindrome}`,
      variables: { num: num, temp: temp, rev: rev, rem: rem },
      condition: `${rev} == ${temp} → ${isPalindrome}`
    });
    
    // Output
    if (isPalindrome) {
      steps.push({
        line: 13,
        description: 'Output: "Palindrome"',
        variables: { num: num, temp: temp, rev: rev, rem: rem },
        condition: '',
        output: 'Palindrome'
      });
    } else {
      steps.push({
        line: 16,
        description: 'Output: "Not a Palindrome"',
        variables: { num: num, temp: temp, rev: rev, rem: rem },
        condition: '',
        output: 'Not a Palindrome'
      });
    }
    
    return steps;
  };

  const startVisualization = () => {
    if (!inputValue || isNaN(inputValue)) {
      alert('Please enter a valid number');
      return;
    }
    
    const steps = generateSteps(inputValue);
    setTraceHistory(steps);
    setCurrentStep(0);
    setCurrentLine(steps[0].line);
    setVariables(steps[0].variables);
    setIsRunning(true);
    setIsComplete(false);
    setOutput('');
  };

  const nextStep = () => {
    if (currentStep < traceHistory.length - 1) {
      const nextStepIndex = currentStep + 1;
      const step = traceHistory[nextStepIndex];
      setCurrentStep(nextStepIndex);
      setCurrentLine(step.line);
      setVariables(step.variables);
      if (step.output) {
        setOutput(step.output);
      }
      if (nextStepIndex === traceHistory.length - 1) {
        setIsComplete(true);
      }
    }
  };

  const reset = () => {
    setIsRunning(false);
    setCurrentStep(0);
    setCurrentLine(-1);
    setVariables({ num: null, temp: null, rev: null, rem: null });
    setTraceHistory([]);
    setIsComplete(false);
    setOutput('');
  };

  const currentStepData = traceHistory[currentStep];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left side - Code */}
      <div className="w-1/2 p-4 bg-gray-900 text-white">
        <div className="mb-4">
          <h2 className="text-xl font-bold mb-2">C++ Code</h2>
          {!isRunning && (
            <div className="mb-4">
              <label className="block text-sm mb-2">Enter a number to check:</label>
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="px-3 py-2 bg-gray-800 border border-gray-600 rounded text-white mr-2"
                placeholder="e.g., 121"
              />
              <button
                onClick={startVisualization}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded font-medium"
              >
                Start Visualization
              </button>
            </div>
          )}
        </div>
        
        <div className="font-mono text-sm">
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
        
        {output && (
          <div className="mt-4 p-3 bg-green-800 rounded">
            <h3 className="font-bold">Output:</h3>
            <p className="text-green-200">{output}</p>
          </div>
        )}
      </div>

      {/* Right side - Trace Table */}
      <div className="w-1/2 p-4">
        <h2 className="text-xl font-bold mb-4">Execution Trace</h2>
        
        {isRunning && (
          <div className="mb-4">
            <div className="flex gap-2 mb-4">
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
            
            <div className="text-sm text-gray-600 mb-2">
              Step {currentStep + 1} of {traceHistory.length}
            </div>
          </div>
        )}

        {/* Current Step Info */}
        {currentStepData && (
          <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500">
            <h3 className="font-bold text-blue-800">Current Step:</h3>
            <p className="text-blue-700">{currentStepData.description}</p>
            {currentStepData.condition && (
              <p className="text-blue-600 font-mono text-sm mt-1">
                Condition: {currentStepData.condition}
              </p>
            )}
            {currentStepData.iteration && (
              <p className="text-blue-600 text-sm mt-1">
                Loop Iteration: {currentStepData.iteration}
              </p>
            )}
          </div>
        )}

        {/* Variables Table */}
        {isRunning && (
          <div className="bg-white rounded-lg shadow">
            <h3 className="text-lg font-semibold p-4 border-b">Variables</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left font-semibold">Variable</th>
                    <th className="px-4 py-2 text-left font-semibold">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="px-4 py-2 font-mono">num</td>
                    <td className="px-4 py-2 font-mono">
                      {variables.num !== null ? variables.num : 'undefined'}
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="px-4 py-2 font-mono">temp</td>
                    <td className="px-4 py-2 font-mono">
                      {variables.temp !== null ? variables.temp : 'undefined'}
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="px-4 py-2 font-mono">rev</td>
                    <td className="px-4 py-2 font-mono">
                      {variables.rev !== null ? variables.rev : 'undefined'}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-mono">rem</td>
                    <td className="px-4 py-2 font-mono">
                      {variables.rem !== null ? variables.rem : 'undefined'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Instructions */}
        {!isRunning && (
          <div className="text-gray-600">
            <p>Enter a number above and click "Start Visualization" to begin the step-by-step execution of the palindrome checking algorithm.</p>
            <br />
            <p>This program:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Reads a number</li>
              <li>Reverses its digits</li>
              <li>Compares the reversed number with the original</li>
              <li>Determines if it's a palindrome</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default PalindromeVisualizer;