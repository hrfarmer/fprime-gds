import { useState } from 'react';
import { useCommandDictionary, useCommands, useSendCommand } from '../hooks/useApi';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';

export function CommandingPage() {
  const { data: commandDict } = useCommandDictionary();
  const { data: commandHistory } = useCommands({ start: 0, limit: 100 });
  const sendCommand = useSendCommand();

  const [selectedCommand, setSelectedCommand] = useState<string>('');
  const [commandArgs, setCommandArgs] = useState<Record<string, any>>({});

  const commands = commandDict?.commands ? Object.entries(commandDict.commands) : [];

  const handleSendCommand = async () => {
    if (!selectedCommand) return;

    try {
      await sendCommand.mutateAsync({
        command: selectedCommand,
        args: commandArgs,
      });
      setCommandArgs({});
      alert('Command sent successfully!');
    } catch (error) {
      alert(`Failed to send command: ${error}`);
    }
  };

  const selectedCommandInfo = commands.find(([name]) => name === selectedCommand)?.[1];

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Command Input */}
        <Card>
          <CardHeader>
            <CardTitle>Send Command</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Select Command</label>
              <select
                className="w-full p-2 border rounded-md bg-background"
                value={selectedCommand}
                onChange={(e) => {
                  setSelectedCommand(e.target.value);
                  setCommandArgs({});
                }}
              >
                <option value="">-- Select a command --</option>
                {commands.map(([name, cmd]: [string, any]) => (
                  <option key={name} value={name}>
                    {cmd.mnemonic || name}
                  </option>
                ))}
              </select>
            </div>

            {selectedCommandInfo && (
              <>
                <div className="p-3 bg-muted rounded-md">
                  <div className="text-sm font-medium">Description:</div>
                  <div className="text-sm text-muted-foreground">
                    {selectedCommandInfo.description || 'No description available'}
                  </div>
                  <div className="text-sm font-medium mt-2">Opcode:</div>
                  <div className="text-sm text-muted-foreground font-mono">
                    {selectedCommandInfo.opcode}
                  </div>
                </div>

                {selectedCommandInfo.args && selectedCommandInfo.args.length > 0 && (
                  <div className="space-y-3">
                    <div className="text-sm font-medium">Arguments:</div>
                    {selectedCommandInfo.args.map((arg: any, idx: number) => (
                      <div key={idx}>
                        <label className="text-sm text-muted-foreground mb-1 block">
                          {arg.name} ({arg.type})
                        </label>
                        <Input
                          placeholder={`Enter ${arg.name}`}
                          value={commandArgs[arg.name] || ''}
                          onChange={(e) =>
                            setCommandArgs({ ...commandArgs, [arg.name]: e.target.value })
                          }
                        />
                      </div>
                    ))}
                  </div>
                )}

                <Button
                  onClick={handleSendCommand}
                  disabled={sendCommand.isPending}
                  className="w-full"
                >
                  {sendCommand.isPending ? 'Sending...' : 'Send Command'}
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        {/* Command History */}
        <Card className="lg:row-span-2">
          <CardHeader>
            <CardTitle>Command History</CardTitle>
          </CardHeader>
          <CardContent className="overflow-auto max-h-[600px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Command</TableHead>
                  <TableHead>Arguments</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {commandHistory && commandHistory.length > 0 ? (
                  commandHistory.map((cmd, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-mono text-sm">{cmd.time}</TableCell>
                      <TableCell className="font-medium">{cmd.template.mnemonic}</TableCell>
                      <TableCell className="text-sm">
                        {cmd.args && cmd.args.length > 0
                          ? cmd.args.map((arg) => `${arg.name}=${arg.value}`).join(', ')
                          : 'None'}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground">
                      No commands in history
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Available Commands List */}
        <Card>
          <CardHeader>
            <CardTitle>Available Commands</CardTitle>
          </CardHeader>
          <CardContent className="overflow-auto max-h-96">
            <div className="space-y-2">
              {commands.map(([name, cmd]: [string, any]) => (
                <div
                  key={name}
                  className="p-2 border rounded-md hover:bg-muted cursor-pointer"
                  onClick={() => {
                    setSelectedCommand(name);
                    setCommandArgs({});
                  }}
                >
                  <div className="font-medium text-sm">{cmd.mnemonic || name}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    {cmd.description || 'No description'}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
